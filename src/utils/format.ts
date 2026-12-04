/**
 * Parses Vietnamese or standard decimal input (accepts both ',' and '.').
 * Returns null for empty, whitespace-only, or malformed strings.
 */
export function parseClinicalNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Replace Vietnamese comma decimal with standard dot
  const normalized = trimmed.replace(',', '.');
  // Must match a clean signed or unsigned decimal number
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

/**
 * Formats numbers using Vietnamese clinical conventions:
 * comma for decimal separator, dot for thousands separator.
 */
export function formatViNumber(
  value: number,
  maxDecimals = 1,
  minDecimals?: number
): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: minDecimals ?? 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

/**
 * Formats a signed delta with explicit '+' or '-' prefix.
 */
export function formatSignedViNumber(value: number, maxDecimals = 1): string {
  if (!Number.isFinite(value)) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatViNumber(value, maxDecimals)}`;
}

/**
 * Normalizes Vietnamese text for diacritic-insensitive quick topic search.
 */
export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}
