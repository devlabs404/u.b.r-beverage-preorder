import { readFile } from 'node:fs/promises';
import path from 'node:path';

const contentTypes: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
};

export async function readOrderSlip(
  docNo: string,
  storedFilename: string,
  canReadLegacyFile: (filename: string) => Promise<boolean>,
) {
  const parts = storedFilename.trim().replace(/\\/g, '/').replace(/^\/?uploads\/slips\//i, '').split('/');
  const filename = parts.at(-1) ?? '';
  const contentType = contentTypes[path.extname(filename).toLowerCase()];
  if (
    !contentType || /[\x00-\x1f<>:"|?*]/.test(filename) ||
    parts.length > 2 || (parts.length === 2 && parts[0].toLowerCase() !== docNo.toLowerCase())
  ) return null;

  const cwd = process.cwd();
  const inStandalone = path.basename(cwd) === 'standalone' && path.basename(path.dirname(cwd)) === '.next';
  const durableRoot = inStandalone ? path.resolve(cwd, '..', '..') : cwd;
  const roots = inStandalone ? [durableRoot, cwd] : [cwd];

  for (const folder of [[docNo], []]) {
    for (const root of roots) {
      const file = path.join(/*turbopackIgnore: true*/ root, 'public', 'uploads', 'slips', ...folder, filename);
      try {
        const data = await readFile(file);
        if (!folder.length && !(await canReadLegacyFile(filename))) return null;
        return { data, contentType };
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      }
    }
  }
  return null;
}
