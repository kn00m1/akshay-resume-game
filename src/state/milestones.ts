// Hoverboard's deposit-flavor-text pattern, adapted: a line at first coin,
// the halfway mark, and 100% (the hire-me payload). null = no popup.
export function milestoneFor(collected: number, total: number): string | null {
  if (total <= 0) return null;
  if (collected === total) return "That's the whole résumé. Now — let's talk.";
  if (collected === 1) return "It's a start.";
  if (collected > 0 && collected === Math.floor(total / 2)) {
    return 'Halfway. The résumé is filling in.';
  }
  return null;
}
