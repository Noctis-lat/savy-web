import type React from "react";
import { useLocation } from "react-router";
import { ROUTES } from "@/app/router/routes";
import { AppNavigationTabs } from "@/components/design-system/patterns/navigation/app-navigation-tabs";
import { Screen } from "@/components/design-system/primitives/screen";
import { FIXED_PAYMENTS_TABS } from "@/content/fixed-payments/fixedPaymentsTabs";
import { FixedPaymentsAction } from "./components/fixed-payments-action";

export const FixedPayments = (): React.ReactElement => {
	const { pathname } = useLocation();

	const activeTab =
		FIXED_PAYMENTS_TABS.find((tab) => tab.value === pathname) ?? FIXED_PAYMENTS_TABS[0];

	const isGeneralTab = activeTab.value === ROUTES.APP.FIXED_PAYMENTS.ROOT;

	const breadcrumbsConfig: BreadcrumbItemConfig[] = isGeneralTab
		? [{ label: "Inicio", href: ROUTES.APP.ROOT }, { label: "Pagos fijos" }]
		: [
				{ label: "Inicio", href: ROUTES.APP.ROOT },
				{ label: "Pagos fijos", href: ROUTES.APP.FIXED_PAYMENTS.ROOT },
				{ label: activeTab.label },
			];

	return (
		<Screen
			backRoute={ROUTES.APP.ROOT}
			breadcrumbsConfig={breadcrumbsConfig}
		>
			<AppNavigationTabs
				config={FIXED_PAYMENTS_TABS}
				defaultValue={ROUTES.APP.FIXED_PAYMENTS.ROOT}
				action={<FixedPaymentsAction />}
			/>
		</Screen>
	);
};
