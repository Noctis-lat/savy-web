// ====================== ENTITY =========================

/** The TRANSFER created by a credit balance refund. Money fields are cents. */
type CreditBalanceRefundTransaction = {
	id: string;
	accountId: string;
	destinationAccountId: string;
	type: "TRANSFER";
	amount: number;
	description: string | null;
	date: string;
	createdAt: string;
};

/** Card figures after the refund. Money fields are cents. */
type CreditBalanceRefundCard = {
	id: string;
	/** Signed: negative when the card still holds a credit balance. */
	currentBalance: number;
	debt: number;
	creditBalance: number;
	availableCredit: number;
};

// ====================== SERVICE =========================

type CreditBalanceService = {
	refundCreditBalance: (
		creditCardId: string,
		payload: RefundCreditBalancePayload,
	) => Promise<RefundCreditBalanceResponse>;
};

// ====================== METHOD TYPES =========================

/** The API rejects a date: the refund is always recorded now. */
type RefundCreditBalancePayload = {
	/** Cents. At most the card's creditBalance. */
	amount: number;
	/** Active DEBIT or CASH account that receives the money. */
	destinationAccountId: string;
	/** Up to 200 characters. */
	description?: string;
};

type RefundCreditBalanceResponse = {
	transaction: CreditBalanceRefundTransaction;
	card: CreditBalanceRefundCard;
};
