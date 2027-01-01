// ====================== ENUMS =========================

/** Computed by the API. Use this as the source of truth for display, not interestAmount. */
type StatementStatus = "pending" | "overdue" | "partial" | "paid";

/** Statement movements can be installments, which the general TransactionType does not model. */
type StatementTransactionType = "INCOME" | "EXPENSE" | "TRANSFER" | "PAYMENT" | "INSTALLMENT";

type InstallmentPlanType = "MSI" | "MSCI";

type InstallmentStatus = "ACTIVE" | "COMPLETED" | "CANCELLED" | "PAID_OFF";

type CommissionType = "ANNUAL_FEE" | "LATE_PAYMENT" | "CASH_ADVANCE" | "INTEREST_CHARGE";

// ====================== ENTITY =========================

type StatementReconciliationSummary = {
	isAdopted: boolean;
	/** Cents. Bank figure minus the computed figure. */
	balanceDifference: number;
};

/** Money fields are cents. */
type CardStatement = {
	id: string;
	creditCardId: string;
	periodStart: string;
	periodEnd: string;
	/** Calculated by the API from the card's payment due days. */
	paymentDueDate?: string;
	/** Signed: negative when the card held a credit balance at the cut. */
	balance: number;
	/** Credit balance (saldo a favor) held at the cut. */
	creditBalance: number;
	minPayment: number;
	minPaymentWithInstallments: number;
	noInterestPayment: number;
	interestAmount: number;
	paidAmount?: number;
	remainingBalance?: number;
	isPaid: boolean;
	isGenerated?: boolean;
	isImported: boolean;
	isEstimated: boolean;
	isReconciled: boolean;
	reconciliation: StatementReconciliationSummary | null;
	/** Returned by the API but not documented in Swagger. */
	isActive: boolean;
	/** Computed by the API. Source of truth for display. */
	status: StatementStatus;
	createdAt: string;
	updatedAt?: string;
};

/** Money fields are cents. */
type InstallmentPurchase = {
	id: string;
	description: string | null;
	amount: number;
	date: string;
};

/** Money fields are cents. */
type InstallmentDetail = {
	number: number;
	totalInstallments: number;
	billedInstallments: number;
	paidInstallments: number;
	remainingInstallments: number;
	monthlyAmount: number;
	principalAmount: number;
	interestAmount: number;
	/** 0 for MSI and legacy plans. */
	ivaAmount: number;
	remainingAmount: number;
	type: InstallmentPlanType;
	status: InstallmentStatus;
	purchase: InstallmentPurchase;
};

type StatementTransaction = {
	id: string;
	accountId: string;
	destinationAccountId?: string | null;
	categoryId?: string | null;
	type: StatementTransactionType;
	/** Cents, like every other transaction amount. */
	amount: number;
	description?: string | null;
	note?: string | null;
	date: string;
	statementId?: string | null;
	/** Null for regular movements. */
	commissionType?: CommissionType | null;
	installmentPlanId?: string | null;
	installmentNumber?: number | null;
	installmentInterest: number | null;
	installmentIva: number | null;
	refundedPlanId: string | null;
	/** Returned by the API but not documented in Swagger. */
	parentTransactionId: string | null;
	installment: InstallmentDetail | null;
	createdAt: string;
	updatedAt: string;
};

// ====================== SERVICE =========================

type CardStatementService = {
	getCardStatements: (params?: CardStatementParams) => Promise<CardStatement[]>;
	getCardStatement: (id: string) => Promise<CardStatement>;
	getCardStatementTransactions: (id: string) => Promise<StatementTransaction[]>;
	createCardStatement: (payload: CreateCardStatementPayload) => Promise<CardStatement>;
	updateCardStatement: (id: string, payload: UpdateCardStatementPayload) => Promise<CardStatement>;
	deleteCardStatement: (id: string) => Promise<void>;
	deleteCardStatementPermanent: (id: string) => Promise<void>;
	activateCardStatement: (id: string) => Promise<CardStatement>;
};

// ====================== METHOD TYPES =========================

type CardStatementParams = {
	creditCardId?: string;
	isPaid?: boolean;
	sortBy?: "periodEnd" | "balance" | "createdAt";
	order?: "asc" | "desc";
};

type CreateCardStatementPayload = {
	creditCardId: string;
	periodStart: string;
	periodEnd: string;
	balance: number;
	minPayment: number;
	noInterestPayment: number;
	interestAmount?: number;
};

type UpdateCardStatementPayload = {
	paidAmount?: number;
	isPaid?: boolean;
};
