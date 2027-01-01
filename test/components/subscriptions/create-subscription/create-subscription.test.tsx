import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
import { describe, expect, it, vi } from "vitest";
import { CreateSubscription } from "@/components/subscriptions/create-subscription";

vi.mock(
	"@/components/subscriptions/create-subscription/components/create-subscription-form",
	() => ({ CreateSubscriptionForm: () => <p>create-subscription-form</p> }),
);
vi.mock(
	"@/components/subscriptions/create-subscription/components/create-subscription-submit",
	() => ({ CreateSubscriptionSubmit: () => <button type="button">Guardar</button> }),
);

const renderCreateSubscription = (props: React.ComponentProps<typeof CreateSubscription>): void => {
	const queryClient = new QueryClient();
	render(
		<QueryClientProvider client={queryClient}>
			<CreateSubscription {...props} />
		</QueryClientProvider>,
	);
};

describe("CreateSubscription", () => {
	it("opens from its own trigger when uncontrolled", async () => {
		const user = userEvent.setup();
		renderCreateSubscription({ mode: "button" });

		await user.click(screen.getByRole("button", { name: "Nueva suscripción" }));

		expect(await screen.findByText("create-subscription-form")).toBeInTheDocument();
	});

	it("renders no trigger and follows the parent when controlled", async () => {
		const user = userEvent.setup();
		const handleOpenChange = vi.fn();
		renderCreateSubscription({ open: true, onOpenChange: handleOpenChange });

		expect(screen.queryByRole("button", { name: "Nueva suscripción" })).not.toBeInTheDocument();
		expect(await screen.findByText("create-subscription-form")).toBeInTheDocument();

		await user.click(screen.getByRole("button", { name: "Cancelar" }));

		expect(handleOpenChange).toHaveBeenCalledWith(false);
	});
});
