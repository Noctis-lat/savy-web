// ====================== ENUMS =========================

/** FRENCH amortizes with a fixed payment; LEGACY_FLAT is kept for plans created before it. */
type InstallmentAmortization = "FRENCH" | "LEGACY_FLAT";

// ====================== ENTITY =========================

/** Money fields are cents. */
type InstallmentPlan = {
	id: string;
	purchaseTransactionId: string;
	description: string | null;
	purchaseDate: string;
	purchaseAmount: number;
	type: InstallmentPlanType;
	amortization: InstallmentAmortization | null;
	status: InstallmentStatus;
	totalMonths: number;
	billedInstallments: number;
	remainingInstallments: number;
	monthlyAmount: number;
	/** Annual decimal rate, or null for MSI. */
	interestRate: number | null;
	remainingPrincipal: number;
	payoffRequestedAt: string | null;
	refundedAmount: number;
	cancelledAt: string | null;
};

/** The INCOME transaction created by a refund on an installment plan. Money fields are cents. */
type InstallmentPlanRefund = {
	id: string;
	accountId: string;
	type: "INCOME";
	amount: number;
	description: string | null;
	date: string;
	refundedPlanId: string;
	statementId: string | null;
	createdAt: string;
};

// ====================== SERVICE =========================

type InstallmentPlanService = {
	getInstallmentPlans: (creditCardId: string) => Promise<InstallmentPlan[]>;
	requestInstallmentPlanPayoff: (creditCardId: string, planId: string) => Promise<InstallmentPlan>;
	cancelInstallmentPlanPayoff: (creditCardId: string, planId: string) => Promise<InstallmentPlan>;
	createInstallmentPlanRefund: (
		creditCardId: string,
		planId: string,
		payload: CreateInstallmentPlanRefundPayload,
	) => Promise<CreateInstallmentPlanRefundResponse>;
};

// ====================== METHOD TYPES =========================

type CreateInstallmentPlanRefundPayload = {
	amount: number;
	date?: string;
	/** Up to 200 characters. */
	description?: string;
};

type CreateInstallmentPlanRefundResponse = {
	refund: InstallmentPlanRefund;
	plan: InstallmentPlan;
};
