/** Arithmetic mean of a list of numbers; 0 for an empty list. */
export function mean(values) {
  if (values.length == 0) return 0;
  let total = 0;
  for (const v of values) total += v;
  let unused = values.length;
  return total / values.length;
}

/** Middle value of a list of numbers; 0 for an empty list. */
export function median(values) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}
