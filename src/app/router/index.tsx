import { createBrowserRouter } from "react-router";
import { AppGuardLayout } from "@/components/design-system/patterns/layouts/app-guard-layout";
import { AppLayout } from "@/components/design-system/patterns/layouts/app-layout";
import { AuthLayout } from "@/components/design-system/patterns/layouts/auth-layout";
import { LandingLayout } from "@/components/design-system/patterns/layouts/landing-layout";
import { ProtectedRoute } from "./protected-route";
import { ROUTES } from "./routes";

export const router = createBrowserRouter([
	{
		path: "*",
		lazy: () => import("@/screens/error-pages/not-found").then((m) => ({ Component: m.NotFound })),
	},
	{
		path: ROUTES.LANDING.ROOT,
		element: <LandingLayout />,
		children: [
			{
				index: true,
				lazy: () => import("@/screens/landing/home").then((m) => ({ Component: m.Home })),
			},
		],
	},
	{
		path: ROUTES.AUTH.ROOT,
		element: <AuthLayout />,
		children: [
			{
				path: ROUTES.AUTH.LOGIN,
				lazy: () => import("@/screens/auth/login").then((m) => ({ Component: m.LoginPage })),
			},
			{
				path: ROUTES.AUTH.REGISTER,
				lazy: () => import("@/screens/auth/register").then((m) => ({ Component: m.Register })),
			},
			{
				path: ROUTES.AUTH.FORGOT_PASSWORD,
				lazy: () => import("@/screens/auth/password").then((m) => ({ Component: m.Password })),
			},
			{
				path: ROUTES.AUTH.RESET_PASSWORD,
				lazy: () =>
					import("@/screens/auth/new-password").then((m) => ({ Component: m.NewPassword })),
			},
		],
	},
	{
		element: <ProtectedRoute />,
		children: [
			{
				element: <AppGuardLayout />,
				children: [
					{
						path: ROUTES.APP.ROOT,
						element: <AppLayout />,
						children: [
							{
								index: true,
								lazy: () =>
									import("@/screens/app/dashboard").then((m) => ({ Component: m.Dashboard })),
							},
							{
								path: ROUTES.APP.BANKS.ROOT,
								lazy: () => import("@/screens/app/banks").then((m) => ({ Component: m.Banks })),
							},
							{
								path: ROUTES.APP.BANKS.DETAIL,
								lazy: () =>
									import("@/screens/app/banks/bank-detail").then((m) => ({
										Component: m.BankDetail,
									})),
							},
							{
								path: ROUTES.APP.ACCOUNTS.ROOT,
								lazy: () =>
									import("@/screens/app/accounts").then((m) => ({ Component: m.Accounts })),
							},
							{
								path: ROUTES.APP.ACCOUNTS.DETAIL,
								lazy: () =>
									import("@/screens/app/accounts/account-detail").then((m) => ({
										Component: m.AccountDetail,
									})),
							},
							{
								path: ROUTES.APP.TRANSACTIONS,
								lazy: () =>
									import("@/screens/app/transactions").then((m) => ({ Component: m.Transactions })),
							},
							{
								path: ROUTES.APP.BUDGETS.ROOT,
								lazy: () => import("@/screens/app/budgets").then((m) => ({ Component: m.Budgets })),
							},
							{
								path: ROUTES.APP.BUDGETS.NEW,
								lazy: () =>
									import("@/screens/app/budgets/new").then((m) => ({ Component: m.BudgetNew })),
							},
							{
								path: ROUTES.APP.BUDGETS.DETAIL,
								lazy: () =>
									import("@/screens/app/budgets/budget-detail").then((m) => ({
										Component: m.BudgetDetail,
									})),
							},
							{
								path: ROUTES.APP.BUDGETS.EDIT,
								lazy: () =>
									import("@/screens/app/budgets/edit").then((m) => ({
										Component: m.BudgetEdit,
									})),
							},
							{
								path: ROUTES.APP.GOALS.ROOT,
								lazy: () => import("@/screens/app/goals").then((m) => ({ Component: m.Goals })),
							},
							{
								path: ROUTES.APP.GOALS.DETAIL,
								lazy: () =>
									import("@/screens/app/goals/goals-detail").then((m) => ({
										Component: m.GoalsDetail,
									})),
							},
							{
								lazy: () =>
									import("@/screens/app/fixed-payments").then((m) => ({
										Component: m.FixedPayments,
									})),
								children: [
									{
										path: ROUTES.APP.FIXED_PAYMENTS.ROOT,
										lazy: () =>
											import("@/screens/app/fixed-payments/general").then((m) => ({
												Component: m.FixedPaymentsGeneral,
											})),
									},
									{
										path: ROUTES.APP.SUBSCRIPTIONS.ROOT,
										lazy: () =>
											import("@/screens/app/subscriptions").then((m) => ({
												Component: m.Subscriptions,
											})),
									},
									{
										path: ROUTES.APP.BILLS.ROOT,
										lazy: () => import("@/screens/app/bills").then((m) => ({ Component: m.Bills })),
									},
									{
										path: ROUTES.APP.PAYMENTS.ROOT,
										lazy: () =>
											import("@/screens/app/payments").then((m) => ({ Component: m.Payments })),
									},
								],
							},
							{
								path: ROUTES.APP.SUBSCRIPTIONS.DETAIL,
								lazy: () =>
									import("@/screens/app/subscriptions/subscription-detail").then((m) => ({
										Component: m.SubscriptionDetail,
									})),
							},
							{
								path: ROUTES.APP.BILLS.DETAIL,
								lazy: () =>
									import("@/screens/app/bills/bill-detail").then((m) => ({
										Component: m.BillDetail,
									})),
							},
							{
								path: ROUTES.APP.PAYMENTS.DETAIL,
								lazy: () =>
									import("@/screens/app/payments/payment-detail").then((m) => ({
										Component: m.PaymentDetail,
									})),
							},
							{
								path: ROUTES.APP.CREDITS.ROOT,
								lazy: () => import("@/screens/app/credits").then((m) => ({ Component: m.Credits })),
							},
							{
								path: ROUTES.APP.CREDITS.DETAIL,
								lazy: () =>
									import("@/screens/app/credits/credit-detail").then((m) => ({
										Component: m.CreditDetail,
									})),
							},
							{
								path: ROUTES.APP.CREDITS.CARDSTATEMENT_DETAIL,
								lazy: () =>
									import("@/screens/app/credits/card-statement-detail").then((m) => ({
										Component: m.CardStatementDetail,
									})),
							},
							{
								path: ROUTES.APP.LOANS.ROOT,
								lazy: () => import("@/screens/app/loans").then((m) => ({ Component: m.Loans })),
							},
							{
								path: ROUTES.APP.ANALYTICS,
								lazy: () =>
									import("@/screens/app/analitycs").then((m) => ({ Component: m.Analitycs })),
							},
							{
								path: ROUTES.APP.SETTINGS.ROOT,
								lazy: () =>
									import("@/screens/app/settings").then((m) => ({ Component: m.Settings })),
								children: [
									{
										index: true,
										lazy: () =>
											import("@/screens/app/settings/profile").then((m) => ({
												Component: m.Profile,
											})),
									},
									{
										path: "profile",
										lazy: () =>
											import("@/screens/app/settings/profile").then((m) => ({
												Component: m.Profile,
											})),
									},
									{
										path: "categories",
										lazy: () =>
											import("@/screens/app/settings/categories").then((m) => ({
												Component: m.Categories,
											})),
									},
									{
										path: "income-sources",
										lazy: () =>
											import("@/screens/app/settings/incomes").then((m) => ({
												Component: m.Incomes,
											})),
									},
								],
							},
						],
					},
					{
						path: ROUTES.APP.ONBOARDING,
						lazy: () =>
							import("@/screens/app/onboarding").then((m) => ({ Component: m.Onboarding })),
					},
				],
			},
			{
				path: "*",
				lazy: () =>
					import("@/screens/error-pages/not-found").then((m) => ({ Component: m.NotFound })),
			},
		],
	},
]);
