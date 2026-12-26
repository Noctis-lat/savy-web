import {
	MOVEMENT_PLURAL_LABEL,
	MOVEMENT_SINGULAR_LABEL,
} from "@/content/transactions/cashFlowContent";

/**
 * Labels a movements count with the right grammatical number.
 *
 * @example formatMovementsCount(1) // "1 movimiento"
 * @example formatMovementsCount(47) // "47 movimientos"
 */
export const formatMovementsCount = (count: number): string => {
	return `${count} ${count === 1 ? MOVEMENT_SINGULAR_LABEL : MOVEMENT_PLURAL_LABEL}`;
};
