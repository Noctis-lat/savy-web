import type React from "react";
import { Link, useLocation } from "react-router";
import {
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { menuItems } from "@/content/app/menuItems";
import { isMenuItemActive } from "@/utils/ui/isMenuItemActive";
import { merge } from "@/utils/ui/mergeStyles";

export const SidebarNavigation = (): React.ReactElement => {
	const { pathname } = useLocation();
	const { isMobile, setOpenMobile } = useSidebar();

	return (
		<>
			{menuItems.map((group) => (
				<SidebarGroup key={group.groupLabel}>
					<SidebarGroupLabel>{group.groupLabel}</SidebarGroupLabel>
					<SidebarMenu>
						{group.children.map((item) => {
							const Icon = item.icon;
							const active = isMenuItemActive(pathname, item);

							return (
								<SidebarMenuItem key={item.label}>
									<SidebarMenuButton asChild>
										<Link
											to={item.href}
											onClick={() => {
												if (isMobile) setOpenMobile(false);
											}}
											className={merge(
												"flex items-center gap-3 px-3 py-2 rounded-md border border-transparent",
												active
													? "bg-primary/15 border-primary/20 text-primary backdrop-blur-sm shadow-sm shadow-primary/10 hover:opacity-85! hover:bg-primary/15! hover:text-primary! hover:border! hover:border-primary/20!"
													: "text-muted-foreground hover:bg-primary/5! hover:text-primary! hover:border! hover:border-primary/20!",
											)}
										>
											<Icon className="size-5" />
											<span className="text-sm">{item.label}</span>
										</Link>
									</SidebarMenuButton>
								</SidebarMenuItem>
							);
						})}
					</SidebarMenu>
				</SidebarGroup>
			))}
		</>
	);
};
