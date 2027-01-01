import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTodayKey } from "@/hooks/ui/useTodayKey";

describe("useTodayKey", () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date(2026, 11, 31, 23, 59));
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("recomputes the day when the tab becomes visible again", () => {
		const { result } = renderHook(() => useTodayKey());
		expect(result.current).toBe("2026-12-31");

		vi.setSystemTime(new Date(2027, 0, 1, 8));
		act(() => {
			document.dispatchEvent(new Event("visibilitychange"));
		});

		expect(result.current).toBe("2027-01-01");
	});
});
