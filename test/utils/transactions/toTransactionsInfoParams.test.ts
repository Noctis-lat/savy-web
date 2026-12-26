import { describe, expect, it } from "vitest";
import { toTransactionsInfoParams } from "@/utils/transactions/toTransactionsInfoParams";

const LIST_PARAMS: TransactionParams = {
	accountId: "account-1",
	bankId: "bank-1",
	type: "EXPENSE",
	categoryId: "category-1",
	search: "coffee",
	period: "month",
	from: "2026-12-01",
	to: "2026-12-26",
	sortBy: "amount",
	order: "asc",
	page: 3,
	limit: 25,
};

describe("toTransactionsInfoParams", () => {
	it("forwards every filter field and requests only the info", () => {
		expect(toTransactionsInfoParams(LIST_PARAMS)).toEqual({
			accountId: "account-1",
			bankId: "bank-1",
			type: "EXPENSE",
			categoryId: "category-1",
			search: "coffee",
			period: "month",
			from: "2026-12-01",
			to: "2026-12-26",
			info: true,
			page: 1,
			limit: 1,
		});
	});

	it("drops sorting params", () => {
		const infoParams = toTransactionsInfoParams(LIST_PARAMS);

		expect(infoParams).not.toHaveProperty("sortBy");
		expect(infoParams).not.toHaveProperty("order");
	});

	it("keeps missing filters undefined", () => {
		const infoParams = toTransactionsInfoParams({ page: 2 });

		expect(infoParams.accountId).toBeUndefined();
		expect(infoParams.bankId).toBeUndefined();
		expect(infoParams.type).toBeUndefined();
		expect(infoParams.categoryId).toBeUndefined();
		expect(infoParams.search).toBeUndefined();
		expect(infoParams.period).toBeUndefined();
		expect(infoParams.from).toBeUndefined();
		expect(infoParams.to).toBeUndefined();
		expect(infoParams).toMatchObject({ info: true, page: 1, limit: 1 });
	});

	it("is independent of list pagination and sorting", () => {
		const firstPage = toTransactionsInfoParams({
			...LIST_PARAMS,
			page: 1,
			limit: 10,
			order: "desc",
		});
		const otherPage = toTransactionsInfoParams({
			...LIST_PARAMS,
			page: 7,
			limit: 50,
			sortBy: "date",
		});

		expect(otherPage).toEqual(firstPage);
	});
});
