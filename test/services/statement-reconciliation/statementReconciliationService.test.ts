import { beforeEach, describe, expect, it, vi } from "vitest";
import { httpClient } from "@/services/http-client";
import { statementReconciliationService } from "@/services/statement-reconciliation";

vi.mock("@/services/http-client", async (importOriginal) => {
	const actual = await importOriginal<typeof import("@/services/http-client")>();
	return {
		...actual,
		httpClient: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
	};
});

const RECONCILIATION: StatementReconciliation = {
	id: "reconciliation-1",
	statementId: "statement-1",
	bank: {
		balance: 1523050,
		noInterestPayment: 980000,
		minPayment: 65000,
		paymentDueDate: "2026-12-07T06:00:00.000Z",
		interestAmount: 9890,
		interestIva: 1582,
		fees: 40600,
	},
	computed: {
		balance: 1482450,
		noInterestPayment: 980000,
		minPayment: 65000,
		paymentDueDate: "2026-12-07T06:00:00.000Z",
		interestAmount: 11472,
	},
	differences: {
		balance: 40600,
		noInterestPayment: 0,
		minPayment: 0,
		paymentDueDays: 0,
		interestAmount: 0,
	},
	notes: null,
	isAdopted: false,
	adoptedAt: null,
	createdAt: "2026-12-01T00:00:00.000Z",
	updatedAt: "2026-12-01T00:00:00.000Z",
};

const RECONCILIATION_PATH = "/card-statements/statement-1/reconciliation";

const apiResponse = <T>(data: T) => ({ data: { success: true, data } });

describe("statementReconciliationService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("gets the reconciliation of a statement", async () => {
		vi.mocked(httpClient.get).mockResolvedValue(apiResponse(RECONCILIATION));

		const reconciliation =
			await statementReconciliationService.getStatementReconciliation("statement-1");

		expect(httpClient.get).toHaveBeenCalledWith(RECONCILIATION_PATH);
		expect(reconciliation).toEqual(RECONCILIATION);
	});

	it("replaces the bank figures of a statement", async () => {
		const payload: UpsertStatementReconciliationPayload = {
			balance: 1523050,
			noInterestPayment: 980000,
			minPayment: 65000,
			paymentDueDate: "2026-12-07",
			interestAmount: 9890,
			interestIva: 1582,
			fees: 40600,
			notes: "Bank charged a late fee",
		};
		vi.mocked(httpClient.put).mockResolvedValue(apiResponse(RECONCILIATION));

		const reconciliation = await statementReconciliationService.upsertStatementReconciliation(
			"statement-1",
			payload,
		);

		expect(httpClient.put).toHaveBeenCalledWith(RECONCILIATION_PATH, payload);
		expect(reconciliation).toEqual(RECONCILIATION);
	});

	it("adopts the bank figures", async () => {
		vi.mocked(httpClient.post).mockResolvedValue(
			apiResponse({ ...RECONCILIATION, isAdopted: true }),
		);

		const reconciliation =
			await statementReconciliationService.adoptStatementReconciliation("statement-1");

		expect(httpClient.post).toHaveBeenCalledWith(`${RECONCILIATION_PATH}/adopt`);
		expect(reconciliation.isAdopted).toBe(true);
	});

	it("undoes the adoption of the bank figures", async () => {
		vi.mocked(httpClient.post).mockResolvedValue(apiResponse(RECONCILIATION));

		const reconciliation =
			await statementReconciliationService.undoStatementReconciliationAdoption("statement-1");

		expect(httpClient.post).toHaveBeenCalledWith(`${RECONCILIATION_PATH}/undo-adopt`);
		expect(reconciliation.isAdopted).toBe(false);
	});

	it("deletes the reconciliation of a statement", async () => {
		vi.mocked(httpClient.delete).mockResolvedValue(apiResponse(null));

		await expect(
			statementReconciliationService.deleteStatementReconciliation("statement-1"),
		).resolves.toBeUndefined();

		expect(httpClient.delete).toHaveBeenCalledWith(RECONCILIATION_PATH);
	});
});
