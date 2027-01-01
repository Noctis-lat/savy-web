import { act, fireEvent, render, screen } from "@testing-library/react";
import type React from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CreateTransaction } from "@/components/transactions/create-transaction";
import type { CreateTransactionFormValues } from "@/schemas/transactions/createTransactionSchema";

const DateProbe = (): React.ReactElement => {
	const { control } = useFormContext<CreateTransactionFormValues>();
	const date = useWatch({ control, name: "date" });
	const accountId = useWatch({ control, name: "accountId" });
	return (
		<p>
			<span data-testid="date">{date}</span>
			<span data-testid="account-id">{accountId}</span>
		</p>
	);
};

vi.mock("@/components/transactions/create-transaction/components/create-transaction-form", () => ({
	CreateTransactionForm: (): React.ReactElement => <DateProbe />,
}));

vi.mock(
	"@/components/transactions/create-transaction/components/create-transaction-submit",
	() => ({
		CreateTransactionSubmit: (): React.ReactElement => <span />,
	}),
);

const openModal = (): void => {
	fireEvent.click(screen.getByRole("button", { name: "Nueva transacción" }));
};

const closeModal = (): void => {
	fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
};

describe("CreateTransaction", () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date(2026, 0, 15, 23, 30));
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("proposes today's date when the modal is opened", () => {
		render(<CreateTransaction accountId="account-1" />);

		openModal();

		expect(screen.getByTestId("date")).toHaveTextContent("2026-01-15");
		expect(screen.getByTestId("account-id")).toHaveTextContent("account-1");
	});

	it("recomputes the date when the modal is reopened on a later day", () => {
		render(<CreateTransaction accountId="account-1" />);

		openModal();
		closeModal();

		act(() => {
			vi.setSystemTime(new Date(2026, 0, 16, 8, 0));
		});

		openModal();

		expect(screen.getByTestId("date")).toHaveTextContent("2026-01-16");
		expect(screen.getByTestId("account-id")).toHaveTextContent("account-1");
	});
});
