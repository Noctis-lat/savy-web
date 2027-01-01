import { vi } from "vitest";
import { usePayments } from "@/hooks/payments/usePayments";

type UsePaymentsResult = ReturnType<typeof usePayments>;

/** Mocks `usePayments` (the test file must `vi.mock("@/hooks/payments/usePayments")`). */
const mockUsePayments = (overrides: Partial<UsePaymentsResult>): void => {
	vi.mocked(usePayments).mockReturnValue({
		activePayments: [],
		matchingPayments: [],
		visiblePayments: [],
		selectedType: undefined,
		monthlyByType: { SUBSCRIPTION: 0, SERVICE: 0, UNCLASSIFIED: 0 },
		nextCharge: undefined,
		hasAnyPayment: true,
		today: new Date(2027, 0, 12),
		nextCharges: new Map(),
		isLoading: false,
		isError: false,
		refetch: vi.fn(),
		...overrides,
	});
};

export { mockUsePayments };
