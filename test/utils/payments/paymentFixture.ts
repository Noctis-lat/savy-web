const PAYMENT_FIXTURE: RecurringExpense = {
	id: "payment-1",
	profileId: "profile-1",
	name: "Netflix",
	amount: 22900,
	frequency: "MONTHLY",
	billingDays: [15],
	type: "SUBSCRIPTION",
	accountId: "account-1",
	isActive: true,
	createdAt: "2026-02-03T18:00:00.000Z",
	updatedAt: "2026-02-03T18:00:00.000Z",
};

const buildPayment = (overrides: Partial<RecurringExpense>): RecurringExpense => ({
	...PAYMENT_FIXTURE,
	...overrides,
});

export { buildPayment, PAYMENT_FIXTURE };
