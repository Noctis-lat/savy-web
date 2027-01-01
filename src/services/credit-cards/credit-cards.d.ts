//* ====================== ENUMS =========================

/** How interest is charged when the no-interest payment is only partially covered. */
type PartialPngiInterestMode = "WHOLE_BALANCE" | "UNPAID_PORTION";

//* ====================== ENTITY =========================

/** Money fields are cents. */
type CreditCard = {
	id: string;
	accountId: string;
	/** Default DEBIT/CASH account used to pay this card; the API sends null when unset. */
	paymentAccountId: string | null;
	/** The full payment account object, or null if no default payment account is set. */
	paymentAccount: Account | null;
	name: string;
	color: string | null;
	icon: string | null;
	creditLimit: number;
	cutDay: number;
	paymentDueDays?: number;
	overLimitTolerance?: number;
	interestRate: number;
	/** Decimal rate charged on cash advances, before IVA. */
	cashAdvanceFeeRate: number;
	annualFee: number;
	/** Month the annual fee is charged (1–12), or null when not set. */
	annualFeeMonth: number | null;
	lateFee: number;
	autoPayOffPlans: boolean;
	partialPngiInterestMode: PartialPngiInterestMode;
	/**
	 * creditLimit − balance, uncapped: negative when over the limit and above the limit
	 * when the card holds a credit balance.
	 */
	availableCredit: number;
	/** Signed: positive when owed, negative when the card holds a credit balance. */
	currentBalance: number;
	/** max(balance, 0). */
	debt: number;
	/** max(−balance, 0). Credit balance (saldo a favor) held by the card. */
	creditBalance: number;
	nextPaymentDueDate: string | null;
	currentCycleCutDate: string;
	currentCyclePaymentDueDate: string;
	createdAt: string;
	updatedAt: string;
};

type CreditCardInfo = {
	totalAvailableCredit: number;
	totalNoInterestPayment: number;
	totalMinPayment: number;
	/** Sum of each card's debt; credit balances are not netted across cards. */
	totalDebt: number;
	totalCreditBalance: number;
	total: number;
};

//* ====================== SERVICE =========================

type CreditCardService = {
	getCreditCards: (params?: CreditCardParams) => Promise<GetCreditCardsResponse>;
	getCreditCard: (id: string) => Promise<CreditCard>;
	getCreditCardByAccountId: (accountId: string) => Promise<CreditCard>;
	createCreditCard: (payload: CreateCreditCardPayload) => Promise<CreditCard>;
	updateCreditCard: (id: string, payload: UpdateCreditCardPayload) => Promise<CreditCard>;
	deleteCreditCard: (id: string) => Promise<void>;
	deleteCreditCardPermanent: (id: string) => Promise<void>;
	activateCreditCard: (id: string) => Promise<CreditCard>;
	getCreditLimitHistory: (id: string) => Promise<CreditLimitChange[]>;
};

//* ====================== GET CREDIT CARDS =========================

type CreditCardParams = {
	search?: string;
	isActive?: boolean;
	bankId?: string;
	hasUnpaidStatement?: boolean;
	sortBy?: "createdAt" | "creditLimit";
	order?: "asc" | "desc";
	page?: number;
	perPage?: number;
};

type GetCreditCardsResponse = {
	data: CreditCard[];
	info: CreditCardInfo;
	page: number;
	perPage: number;
	total: number;
	totalPages: number;
};

//* ====================== CREATE CREDIT CARD =========================

type CreateCreditCardPayload = {
	accountId: string;
	creditLimit: number;
	cutDay: number;
	paymentDay: number;
	interestRate: number;
	paymentAccountId?: string;
	cashAdvanceFeeRate?: number;
	annualFee?: number;
	annualFeeMonth?: number;
	lateFee?: number;
	autoPayOffPlans?: boolean;
	partialPngiInterestMode?: PartialPngiInterestMode;
	/** Imports the last statement issued by the bank when the card is created. */
	lastStatement?: OpeningStatementPayload;
};

type OpeningStatementPayload = {
	/** YYYY-MM-DD. */
	cutDate: string;
	statementBalance: number;
	noInterestPayment: number;
	minPayment: number;
	/** YYYY-MM-DD. */
	paymentDueDate?: string;
	paidAmount?: number;
	/** YYYY-MM-DD. */
	paymentDate?: string;
	installmentPlans?: ImportedInstallmentPlanPayload[];
};

type ImportedInstallmentPlanPayload = {
	description: string;
	type: InstallmentPlanType;
	originalAmount: number;
	totalMonths: number;
	billedMonths: number;
	monthlyAmount?: number;
	/** Annual decimal rate. Required for MSCI. */
	interestRate?: number;
	/** YYYY-MM-DD. */
	purchaseDate?: string;
};

//* ====================== UPDATE CREDIT CARD =========================

type UpdateCreditCardPayload = {
	creditLimit?: number;
	cutDay?: number;
	paymentDay?: number;
	interestRate?: number;
	name?: string;
	color?: string;
	icon?: string;
	/** Send null to clear the default payment account. */
	paymentAccountId?: string | null;
	/** YYYY-MM-DD. Date the new credit limit takes effect. */
	creditLimitEffectiveDate?: string;
	cashAdvanceFeeRate?: number;
	annualFee?: number;
	/** Send null to clear the annual fee month. */
	annualFeeMonth?: number | null;
	lateFee?: number;
	autoPayOffPlans?: boolean;
	partialPngiInterestMode?: PartialPngiInterestMode;
};

//* ====================== GET CREDIT LIMIT HISTORY =========================

type CreditLimitChange = {
	creditLimit: number;
	effectiveAt: string;
};