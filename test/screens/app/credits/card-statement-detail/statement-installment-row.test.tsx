import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatementInstallmentRow } from "@/screens/app/credits/card-statement-detail/components/card-statement-transactions/components/statement-installment-row";
import { formatCurrency } from "@/utils/formatters/formatCurrency";

const INSTALLMENT: InstallmentDetail = {
	number: 2,
	totalInstallments: 6,
	billedInstallments: 2,
	paidInstallments: 1,
	remainingInstallments: 4,
	monthlyAmount: 214231,
	principalAmount: 200311,
	interestAmount: 12000,
	ivaAmount: 1920,
	remainingAmount: 428462,
	type: "MSCI",
	status: "ACTIVE",
	purchase: {
		id: "purchase-1",
		description: "Laptop",
		amount: 1200000,
		date: "2026-09-10T00:00:00.000Z",
	},
};

const STATEMENT_TRANSACTION: StatementTransaction = {
	id: "transaction-1",
	accountId: "account-1",
	destinationAccountId: null,
	categoryId: null,
	type: "INSTALLMENT",
	amount: 214231,
	description: "Laptop",
	note: null,
	date: "2026-10-15T00:00:00.000Z",
	statementId: "statement-1",
	commissionType: null,
	installmentPlanId: "plan-1",
	installmentNumber: 2,
	installmentInterest: 12000,
	installmentIva: 1920,
	refundedPlanId: null,
	parentTransactionId: null,
	installment: INSTALLMENT,
	createdAt: "2026-10-15T00:00:00.000Z",
	updatedAt: "2026-10-15T00:00:00.000Z",
};

describe("StatementInstallmentRow", () => {
	it("formats the cent amounts straight from the API", () => {
		render(<StatementInstallmentRow statementTransaction={STATEMENT_TRANSACTION} />);

		expect(formatCurrency(214231)).toBe("$2,142.31");
		expect(screen.getByText("$2,142.31")).toBeInTheDocument();
		expect(screen.getByText(`Restan ${formatCurrency(428462)}`)).toBeInTheDocument();
		expect(screen.getByText(`Intereses ${formatCurrency(12000)}`)).toBeInTheDocument();
	});

	it("hides the interest when the installment has none", () => {
		render(
			<StatementInstallmentRow
				statementTransaction={{
					...STATEMENT_TRANSACTION,
					installment: { ...INSTALLMENT, type: "MSI", interestAmount: 0, ivaAmount: 0 },
				}}
			/>,
		);

		expect(screen.queryByText(/Intereses/)).not.toBeInTheDocument();
	});

	it("renders nothing when the movement is not an installment", () => {
		const { container } = render(
			<StatementInstallmentRow
				statementTransaction={{ ...STATEMENT_TRANSACTION, installment: null }}
			/>,
		);

		expect(container).toBeEmptyDOMElement();
	});
});
