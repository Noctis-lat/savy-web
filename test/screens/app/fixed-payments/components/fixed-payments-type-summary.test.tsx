import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { usePayments } from "@/hooks/payments/usePayments";
import { FixedPaymentsTypeSummary } from "@/screens/app/fixed-payments/components/fixed-payments-type-summary";
import { buildPayment } from "../../../../utils/payments/paymentFixture";

vi.mock("@/hooks/payments/usePayments", () => ({ usePayments: vi.fn() }));

type UsePaymentsResult = ReturnType<typeof usePayments>;

const mockUsePayments = (overrides: Partial<UsePaymentsResult>): void => {
	vi.mocked(usePayments).mockReturnValue({
		activePayments: [],
		matchingPayments: [],
		visiblePayments: [],
		selectedType: undefined,
		monthlyByType: { SUBSCRIPTION: 0, SERVICE: 0, UNCLASSIFIED: 0 },
		nextCharge: undefined,
		hasAnyPayment: false,
		today: new Date(2027, 0, 12),
		nextCharges: new Map(),
		isLoading: false,
		isError: false,
		refetch: vi.fn(),
		...overrides,
	});
};

describe("FixedPaymentsTypeSummary", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders a skeleton while loading", () => {
		mockUsePayments({ isLoading: true });

		const { container } = render(<FixedPaymentsTypeSummary type="SERVICE" />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
	});

	it("summarizes the tab type against every active fixed payment", () => {
		mockUsePayments({
			activePayments: [
				buildPayment({ id: "netflix", type: "SUBSCRIPTION" }),
				buildPayment({ id: "light", type: "SERVICE" }),
				buildPayment({ id: "water", type: "SERVICE" }),
			],
			monthlyByType: { SUBSCRIPTION: 10000, SERVICE: 30000, UNCLASSIFIED: 0 },
		});

		render(<FixedPaymentsTypeSummary type="SERVICE" />);

		expect(usePayments).toHaveBeenCalledWith("SERVICE");
		expect(screen.getByText("Servicios al mes")).toBeInTheDocument();
		expect(screen.getByText("2 de 3 pagos fijos")).toBeInTheDocument();
		expect(screen.getByText("75 % de tus pagos fijos")).toBeInTheDocument();
	});
});
