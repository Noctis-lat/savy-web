// ====================== ENTITY =========================

/** Figures printed on the bank statement. Money fields are cents. */
type StatementReconciliationBank = {
	/** Signed: negative when the card held a credit balance at the cut. */
	balance: number;
	noInterestPayment: number;
	minPayment: number;
	paymentDueDate: string;
	/** Interest before IVA, or null when not entered. */
	interestAmount: number | null;
	/** IVA on the interest, or null when not entered. */
	interestIva: number | null;
	/** Fees with IVA included, or null when not entered. */
	fees: number | null;
};

/** Figures computed by Savy for the same statement. Money fields are cents. */
type StatementReconciliationComputed = {
	balance: number;
	noInterestPayment: number;
	minPayment: number;
	paymentDueDate: string | null;
	/** IVA included. */
	interestAmount: number;
};

/** Per-field differences (bank − computed). Money fields are cents. */
type StatementReconciliationDifferences = {
	balance: number;
	noInterestPayment: number;
	minPayment: number;
	paymentDueDays: number | null;
	interestAmount: number | null;
};

type StatementReconciliation = {
	id: string;
	statementId: string;
	bank: StatementReconciliationBank;
	computed: StatementReconciliationComputed;
	differences: StatementReconciliationDifferences;
	notes: string | null;
	isAdopted: boolean;
	adoptedAt: string | null;
	createdAt: string;
	updatedAt: string;
};

// ====================== SERVICE =========================

type StatementReconciliationService = {
	getStatementReconciliation: (statementId: string) => Promise<StatementReconciliation>;
	upsertStatementReconciliation: (
		statementId: string,
		payload: UpsertStatementReconciliationPayload,
	) => Promise<StatementReconciliation>;
	adoptStatementReconciliation: (statementId: string) => Promise<StatementReconciliation>;
	undoStatementReconciliationAdoption: (statementId: string) => Promise<StatementReconciliation>;
	deleteStatementReconciliation: (statementId: string) => Promise<void>;
};

// ====================== METHOD TYPES =========================

/**
 * Bank figures of a statement, in cents. PUT replaces everything:
 * omitted optional fields are cleared.
 */
type UpsertStatementReconciliationPayload = {
	/** Signed: negative when the card held a credit balance at the cut. */
	balance: number;
	noInterestPayment: number;
	minPayment: number;
	/** YYYY-MM-DD. */
	paymentDueDate: string;
	/** Interest before IVA. */
	interestAmount?: number;
	/** Requires interestAmount. */
	interestIva?: number;
	/** IVA included. */
	fees?: number;
	/** Up to 500 characters. */
	notes?: string;
};
