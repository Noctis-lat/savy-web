import type React from "react";
import { useLocation } from "react-router";
import { ROUTES } from "@/app/router/routes";
import { CreateBill } from "@/components/bills/create-bill";
import { AddFixedPaymentMenu } from "@/components/payments/add-fixed-payment-menu";
import { CreatePayment } from "@/components/payments/create-payment";
import { CreateSubscription } from "@/components/subscriptions/create-subscription";

/** Create action of the active "Pagos fijos" tab, shown on the tabs row. */
export const FixedPaymentsAction = (): React.ReactElement | null => {
	const { pathname } = useLocation();

	if (pathname === ROUTES.APP.FIXED_PAYMENTS.ROOT) return <AddFixedPaymentMenu />;
	if (pathname === ROUTES.APP.SUBSCRIPTIONS.ROOT) return <CreateSubscription mode="button" />;
	if (pathname === ROUTES.APP.BILLS.ROOT) return <CreateBill mode="button" />;
	if (pathname === ROUTES.APP.PAYMENTS.ROOT) return <CreatePayment mode="button" />;

	return null;
};
