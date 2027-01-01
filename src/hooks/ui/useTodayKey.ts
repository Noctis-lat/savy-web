import { format } from "date-fns";
import { useEffect, useState } from "react";

const getTodayKey = (): string => format(new Date(), "yyyy-MM-dd");

/**
 * Local `yyyy-MM-dd` of today, recomputed when the tab becomes visible again, so date-relative
 * UI ("en 3 días") does not go stale after midnight in a background tab. Memoize derived dates
 * on this key.
 */
export const useTodayKey = (): string => {
	const [todayKey, setTodayKey] = useState<string>(getTodayKey);

	useEffect(() => {
		const handleVisibilityChange = (): void => {
			// Same string → React bails out of the update.
			if (document.visibilityState === "visible") setTodayKey(getTodayKey());
		};

		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
	}, []);

	return todayKey;
};
