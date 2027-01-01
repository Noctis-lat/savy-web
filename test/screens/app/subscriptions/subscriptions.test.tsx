import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQuerySubscriptions } from "@/hooks/subscriptions/useQuerySubscriptions";
import { Subscriptions } from "@/screens/app/subscriptions";

vi.mock("@/hooks/subscriptions/useQuerySubscriptions", () => ({ useQuerySubscriptions: vi.fn() }));
vi.mock("@/components/subscriptions/create-subscription", () => ({
	CreateSubscription: () => <button type="button">Nueva suscripción</button>,
}));
vi.mock("@/screens/app/subscriptions/components/subscriptions-kpis", () => ({
	SubscriptionsKpis: () => <div>subscriptions-kpis</div>,
}));
vi.mock("@/screens/app/subscriptions/components/subscriptions-filters", () => ({
	SubscriptionsFilters: () => <div>subscriptions-filters</div>,
}));
vi.mock("@/screens/app/subscriptions/components/subscriptions-list", () => ({
	SubscriptionsList: () => <div>subscriptions-list</div>,
}));

type QuerySubscriptionsResult = ReturnType<typeof useQuerySubscriptions>;

const INFO_FIXTURE = {} as RecurringByTypeInfo;

const mockQuerySubscriptions = (overrides: Partial<QuerySubscriptionsResult>): void => {
	vi.mocked(useQuerySubscriptions).mockReturnValue({
		subscriptions: undefined,
		subscriptionsInfo: undefined,
		page: undefined,
		perPage: undefined,
		total: undefined,
		totalPages: undefined,
		isLoading: false,
		...overrides,
	});
};

describe("Subscriptions screen", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders the skeleton while loading", () => {
		mockQuerySubscriptions({ isLoading: true });

		const { container } = render(<Subscriptions />);

		expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Nueva suscripción" })).not.toBeInTheDocument();
	});

	it("renders the empty state when there is no info", () => {
		mockQuerySubscriptions({ subscriptionsInfo: undefined });

		render(<Subscriptions />);

		expect(screen.getByText("Sin suscripciones para mostrar")).toBeInTheDocument();
	});

	it("renders the create action and content without its own breadcrumbs", () => {
		mockQuerySubscriptions({ subscriptionsInfo: INFO_FIXTURE, total: 3 });

		render(<Subscriptions />);

		expect(screen.getByRole("button", { name: "Nueva suscripción" })).toBeInTheDocument();
		expect(screen.getByText("subscriptions-kpis")).toBeInTheDocument();
		expect(screen.getByText("subscriptions-filters")).toBeInTheDocument();
		expect(screen.getByText("subscriptions-list")).toBeInTheDocument();
		expect(screen.queryByText("Inicio")).not.toBeInTheDocument();
		expect(screen.queryByRole("navigation", { name: /breadcrumb/i })).not.toBeInTheDocument();
	});
});
