/**
 * useExperience — Dynamic experience calculation hook
 *
 * Returns an object with:
 *   - years    {number}  full years elapsed
 *   - months   {number}  total months elapsed
 *   - label    {string}  formatted display string
 *   - statNum  {string}  short number for stat cards (e.g. "1+" or "8 mo")
 *   - statLabel{string}  short label for stat cards (e.g. "Years Exp." or "Months Exp.")
 *
 * Logic:
 *   < 1 year  → "X Months of Experience"
 *   ≥ 1 year  → "X+ Years of Experience"
 */
export function getExperience(startDateStr) {
  const start = new Date(startDateStr);
  const now   = new Date();

  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  const years  = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years < 1) {
    return {
      years,
      months: totalMonths,
      label:   `${totalMonths} Month${totalMonths !== 1 ? 's' : ''} of Experience`,
      statNum:  `${totalMonths}`,
      statLabel: 'Months Exp.',
    };
  }

  return {
    years,
    months,
    label:   `${years}+ Year${years !== 1 ? 's' : ''} of Experience`,
    statNum:  `${years}+`,
    statLabel: 'Years Exp.',
  };
}
