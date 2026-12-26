import { act, render, screen } from "@testing-library/react";
import { MotionGlobalConfig } from "framer-motion";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { CASH_FLOW_KPI_FIXTURES } from "@/content/transactions/cashFlowKpiFixtures";
import { useQueryTransactions } from "@/hooks/transactions/useQueryTransactions";
import { TransactionsHeader } from "@/screens/app/transactions/components/transactions-header";
import { useTransactionsController } from "@/storage/transactions/transactionsController";

vi.mock("@/hooks/transactions/useQueryTransactions", () => ({ useQueryTransactions: vi.fn() }));
vi.mock("@/components/transactions/create-transaction", () => ({
	CreateTransaction: ({ trigger }: { trigger?: React.ReactElement }) => trigger ?? null,
}));

type QueryTransactionsResult = ReturnType<typeof useQueryTransactions>;

const mockQueryTransactions = (overrides: Partial<QueryTransactionsResult>): void => {
	vi.mocked(useQueryTransactions).mockReturnValue({
		transactions: undefined,
		transactionsInfo: undefined,
		total: undefined,
		page: undefined,
		limit: undefined,
		totalPages: undefined,
		isLoading: false,
		...overrides,
	});
};

const lastQueryParams = (): TransactionParams | undefined => {
	return vi.mocked(useQueryTransactions).mock.lastCall?.[0];
};

describe("TransactionsHeader", () => {
	beforeAll(() => {
		MotionGlobalConfig.skipAnimations = true;
	});

	beforeEach(() => {
		vi.clearAllMocks();
		useTransactionsController.getState().resetFilters();
		mockQueryTransactions({
			transactionsInfo: CASH_FLOW_KPI_FIXTURES.withComparison.info,
			total: CASH_FLOW_KPI_FIXTURES.withComparison.total,
		});
	});

	it("requests the KPIs with the same filters as the list", () => {
		act(() => {
			const controller = useTransactionsController.getState();
			controller.setPeriod("month");
			controller.setAccountId("acc-1");
			controller.setType("EXPENSE");
			controller.setSearch("uber");
			controller.setPage(3);
		});

		render(<TransactionsHeader />);

		expect(lastQueryParams()).toEqual(
			expect.objectContaining({
				period: "month",
				accountId: "acc-1",
				type: "EXPENSE",
				search: "uber",
				info: true,
				page: 1,
				limit: 1,
			}),
		);
	});

	it("requests the KPIs again when the controller filters change", () => {
		render(<TransactionsHeader />);

		expect(lastQueryParams()).toEqual(expect.objectContaining({ period: undefined, info: true }));

		act(() => {
			useTransactionsController.getState().setPeriod("day");
		});

		expect(lastQueryParams()).toEqual(expect.objectContaining({ period: "day", info: true }));

		act(() => {
			useTransactionsController.getState().setBankId("bank-9");
		});

		expect(lastQueryParams()).toEqual(
			expect.objectContaining({ period: "day", bankId: "bank-9", info: true }),
		);
	});

	it("shows the loading skeleton while the KPIs load", () => {
		mockQueryTransactions({ isLoading: true });

		render(<TransactionsHeader />);

		expect(screen.getByTestId("transactions-header-skeleton")).toBeInTheDocument();
		expect(screen.queryByText("Balance neto")).not.toBeInTheDocument();
	});

	it("renders zero values without the empty hint when the info is missing", () => {
		mockQueryTransactions({ transactionsInfo: undefined, total: undefined });

		render(<TransactionsHeader />);

		expect(screen.getAllByText("Balance neto").length).toBeGreaterThan(0);
		expect(screen.queryByText("Sin movimientos en este periodo.")).not.toBeInTheDocument();
		expect(screen.queryByText("Registrar movimiento")).not.toBeInTheDocument();
	});

	it("offers to register a movement when the period has none", () => {
		mockQueryTransactions({
			transactionsInfo: CASH_FLOW_KPI_FIXTURES.allZeros.info,
			total: 0,
		});

		render(<TransactionsHeader />);

		expect(screen.getAllByText("Sin movimientos en este periodo.").length).toBeGreaterThan(0);
		expect(screen.getAllByRole("button", { name: "Registrar movimiento" }).length).toBeGreaterThan(
			0,
		);
	});
});
