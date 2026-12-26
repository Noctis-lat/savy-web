import { formatCurrency } from "@/utils/formatters/formatCurrency";
import { formatSignedCurrency } from "@/utils/formatters/formatSignedCurrency";

/**
 * Formats an unsigned cash-flow amount (income or expenses). Only negative
 * values carry a sign, so refunds that outweigh spending read "−$1,250.00".
 */
export const formatCashFlowAmount = (value: number): string => {
	return value < 0 ? formatSignedCurrency(value) : formatCurrency(value);
};
