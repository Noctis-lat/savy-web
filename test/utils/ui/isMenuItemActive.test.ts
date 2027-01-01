import { describe, expect, it } from "vitest";
import { ROUTES } from "@/app/router/routes";
import { isMenuItemActive } from "@/utils/ui/isMenuItemActive";

const DASHBOARD_ITEM = { href: ROUTES.APP.ROOT };

const FIXED_PAYMENTS_ITEM = {
	href: ROUTES.APP.FIXED_PAYMENTS.ROOT,
	activePaths: [ROUTES.APP.SUBSCRIPTIONS.ROOT, ROUTES.APP.BILLS.ROOT, ROUTES.APP.PAYMENTS.ROOT],
};

describe("isMenuItemActive", () => {
	it("matches the dashboard root only exactly", () => {
		expect(isMenuItemActive("/app", DASHBOARD_ITEM)).toBe(true);
		expect(isMenuItemActive("/app/budgets", DASHBOARD_ITEM)).toBe(false);
	});

	it("matches the href as a prefix", () => {
		expect(isMenuItemActive("/app/fixed-payments", FIXED_PAYMENTS_ITEM)).toBe(true);
	});

	it("matches any of the extra active paths as a prefix", () => {
		expect(isMenuItemActive("/app/subscriptions", FIXED_PAYMENTS_ITEM)).toBe(true);
		expect(isMenuItemActive("/app/subscriptions/123", FIXED_PAYMENTS_ITEM)).toBe(true);
		expect(isMenuItemActive("/app/bills", FIXED_PAYMENTS_ITEM)).toBe(true);
		expect(isMenuItemActive("/app/payments/9", FIXED_PAYMENTS_ITEM)).toBe(true);
	});

	it("does not match unrelated routes", () => {
		expect(isMenuItemActive("/app/budgets", FIXED_PAYMENTS_ITEM)).toBe(false);
	});
});
