import { describe, expect, it } from "vitest";
import { buildPaymentDetailHref } from "@/utils/payments/buildPaymentDetailHref";

describe("buildPaymentDetailHref", () => {
	it("builds the detail route of each type", () => {
		expect(buildPaymentDetailHref({ id: "1", type: "SUBSCRIPTION" })).toBe("/app/subscriptions/1");
		expect(buildPaymentDetailHref({ id: "2", type: "SERVICE" })).toBe("/app/bills/2");
		expect(buildPaymentDetailHref({ id: "3", type: "UNCLASSIFIED" })).toBe("/app/payments/3");
	});
});
