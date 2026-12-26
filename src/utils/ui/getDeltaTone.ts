/**
 * Resolves whether a delta is good, bad or neutral news for the given polarity.
 * Zero and non-finite deltas are always neutral.
 *
 * @example getDeltaTone(5) // "good"
 * @example getDeltaTone(5, "positive-is-bad") // "bad"
 */
export const getDeltaTone = (
	delta: number,
	polarity: DeltaPolarity = "positive-is-good",
): DeltaTone => {
	if (!Number.isFinite(delta) || delta === 0) return "neutral";

	const isIncrease = delta > 0;
	const isGood = polarity === "positive-is-good" ? isIncrease : !isIncrease;

	return isGood ? "good" : "bad";
};
