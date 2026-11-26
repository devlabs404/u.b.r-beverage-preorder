export function formatCustomerPhoneAndName(name: string, tel: string) {
  const trimmedName = (name || '').trim();
  const rawTel = (tel || '').trim();
  const digitsOnly = rawTel.replace(/[^0-9]/g, '');

  // 10 digits Thai phone starting with 0, e.g. 0870715864 -> 087 071 5864
  if (digitsOnly.startsWith('0') && digitsOnly.length === 10) {
    const formattedTel = `${digitsOnly.slice(0, 3)} ${digitsOnly.slice(3, 6)} ${digitsOnly.slice(6)}`;
    return {
      displayName: trimmedName || 'ผู้สั่งซื้อ',
      formattedTel,
    };
  }

  // 9 digits mobile without 0, e.g. 870715864 -> 087 071 5864
  if (!digitsOnly.startsWith('0') && digitsOnly.length === 9) {
    const withZero = `0${digitsOnly}`;
    const formattedTel = `${withZero.slice(0, 3)} ${withZero.slice(3, 6)} ${withZero.slice(6)}`;
    return {
      displayName: trimmedName || 'ผู้สั่งซื้อ',
      formattedTel,
    };
  }

  // 9 digits landline starting with 0, e.g. 045263380 -> 045 263 380
  if (digitsOnly.startsWith('0') && digitsOnly.length === 9) {
    const formattedTel = `${digitsOnly.slice(0, 3)} ${digitsOnly.slice(3, 6)} ${digitsOnly.slice(6)}`;
    return {
      displayName: trimmedName || 'ผู้สั่งซื้อ',
      formattedTel,
    };
  }

  // Fallback with rawTel
  if (rawTel) {
    return {
      displayName: trimmedName || 'ผู้สั่งซื้อ',
      formattedTel: rawTel,
    };
  }

  return {
    displayName: trimmedName || 'ผู้สั่งซื้อ',
    formattedTel: '-',
  };
}
