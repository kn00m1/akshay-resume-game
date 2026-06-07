// Multi-jump à la Hoverboard: each press is allowed once the cooldown has passed,
// in the air or on the ground, so repeated taps climb. Pure + unit-testable.
export function canJump(now: number, lastJumpAt: number, cooldownMs: number): boolean {
  return now - lastJumpAt >= cooldownMs;
}
