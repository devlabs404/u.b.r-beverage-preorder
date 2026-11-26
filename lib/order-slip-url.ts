export function getOrderSlipUrl(docNo: string, filename?: string, search?: URLSearchParams) {
  const storedFilename = filename?.trim();
  if (storedFilename && /^https?:\/\//i.test(storedFilename)) return storedFilename;

  const params = new URLSearchParams(search);
  params.set('view', 'slip');
  return `/api/orders/${encodeURIComponent(docNo.trim())}?${params}`;
}
