import { ROUTES } from "@/app/router/routes";
import type { MenuItem } from "@/content/app/menuItems";

/**
 * Resolves whether a sidebar menu item is active for the current pathname.
 * The dashboard root only matches exactly; any other item matches its href
 * or one of its extra `activePaths` as a prefix.
 */
export const isMenuItemActive = (
	pathname: string,
	item: Pick<MenuItem, "href" | "activePaths">,
): boolean => {
	if (item.href === ROUTES.APP.ROOT) return pathname === item.href;

	const paths = [item.href, ...(item.activePaths ?? [])];

	return paths.some((path) => pathname.startsWith(path));
};
