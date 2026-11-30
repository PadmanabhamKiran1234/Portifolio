/** Tiny className combiner (clsx-lite) — keeps component markup readable. */
export function cn(...parts) {
  return parts
    .filter(Boolean)
    .map((p) => (typeof p === 'string' ? p : Array.isArray(p) ? cn(...p) : ''))
    .join(' ')
    .trim();
}

export default cn;
