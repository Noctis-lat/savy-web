export const ROUTES = {
	LANDING: {
		ROOT: "/",
	},

	AUTH: {
		ROOT: "/auth",
		LOGIN: "/auth/login",
		REGISTER: "/auth/register",
		FORGOT_PASSWORD: "/auth/forgot-password",
		RESET_PASSWORD: "/auth/reset-password",
	},

	APP: {
		ROOT: "/app",
		DASHBOARD: "/app",
		ONBOARDING: "/app/onboarding",
		BANKS: {
			ROOT: "/app/banks",
			DETAIL: "/app/banks/:id",
		},
		ACCOUNTS: {
			ROOT: "/app/accounts",
			DETAIL: "/app/accounts/:account_id",
			NEW: "/app/accounts/new",
			EDIT: "/app/accounts/:account_id/edit",
		},
		TRANSACTIONS: "/app/transactions",
		BUDGETS: {
			ROOT: "/app/budgets",
			DETAIL: "/app/budgets/:budget_id",
			NEW: "/app/budgets/new",
			EDIT: "/app/budgets/:budget_id/edit",
		},
		GOALS: {
			ROOT: "/app/goals",
			DETAIL: "/app/goals/:goal_id",
		},
		FIXED_PAYMENTS: {
			ROOT: "/app/fixed-payments",
		},
		SUBSCRIPTIONS: {
			ROOT: "/app/subscriptions",
			DETAIL: "/app/subscriptions/:subscription_id",
			NEW: "/app/subscriptions/new",
			EDIT: "/app/subscriptions/:subscription_id/edit",
		},
		BILLS: {
			ROOT: "/app/bills",
			DETAIL: "/app/bills/:bill_id",
			NEW: "/app/bills/new",
			EDIT: "/app/bills/:bill_id/edit",
		},
		PAYMENTS: {
			ROOT: "/app/payments",
			DETAIL: "/app/payments/:payment_id",
			NEW: "/app/payments/new",
			EDIT: "/app/payments/:payment_id/edit",
		},
		CREDITS: {
			ROOT: "/app/credits",
			DETAIL: "/app/credits/:credit_id",
			CARDSTATEMENT_DETAIL: "/app/credits/:credit_id/card-statement/:card_statement_id",
		},
		LOANS: {
			ROOT: "/app/loans",
			DETAIL: "/app/loans/:loan_id",
		},
		ANALYTICS: "/app/analytics",
		SETTINGS: {
			ROOT: "/app/settings",
			PROFILE: "/app/settings/profile",
			CATEGORIES: "/app/settings/categories",
			INCOME_SOURCES: "/app/settings/income-sources",
		},
	},
	AUX: {
		ROOT: "/aux",
	},
} as const;
