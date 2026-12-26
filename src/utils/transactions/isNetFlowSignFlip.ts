/**
 * True when the net flow crossed zero between ranges: opposite signs,
 * or exactly one of the values is 0. Both 0 is not a flip.
 */
export const isNetFlowSignFlip = (current: number, previous: number): boolean => {
	return Math.sign(current) !== Math.sign(previous);
};
