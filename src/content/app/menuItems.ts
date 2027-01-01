import type { LucideIcon } from "lucide-react";
import {
	ArrowUpDown,
	CreditCard,
	HandCoins,
	Landmark,
	LayoutDashboard,
	PieChart,
	Repeat,
	Settings,
	Target,
	TrendingUp,
	Wallet,
} from "lucide-react";
import { ROUTES } from "@/app/router/routes";

type MenuItem = {
	label: string;
	href: string;
	icon: LucideIcon;
	activePaths?: string[];
};

type MenuGroup = {
	groupLabel: string;
	children: MenuItem[];
};

export type { MenuGroup, MenuItem };

export const menuItems: MenuGroup[] = [
	{
		groupLabel: "General",
		children: [{ label: "Dashboard", href: ROUTES.APP.ROOT, icon: LayoutDashboard }],
	},
	{
		groupLabel: "Finanzas",
		children: [
			{ label: "Bancos", href: ROUTES.APP.BANKS.ROOT, icon: Landmark },
			{ label: "Cuentas", href: ROUTES.APP.ACCOUNTS.ROOT, icon: Wallet },
			{ label: "Movimientos", href: ROUTES.APP.TRANSACTIONS, icon: ArrowUpDown },
		],
	},
	{
		groupLabel: "Organización",
		children: [
			{ label: "Presupuestos", href: ROUTES.APP.BUDGETS.ROOT, icon: PieChart },
			{ label: "Metas", href: ROUTES.APP.GOALS.ROOT, icon: Target },
			{
				label: "Pagos fijos",
				href: ROUTES.APP.FIXED_PAYMENTS.ROOT,
				icon: Repeat,
				activePaths: [
					ROUTES.APP.SUBSCRIPTIONS.ROOT,
					ROUTES.APP.BILLS.ROOT,
					ROUTES.APP.PAYMENTS.ROOT,
				],
			},
		],
	},
	{
		groupLabel: "Compromisos",
		children: [
			{ label: "Créditos", href: ROUTES.APP.CREDITS.ROOT, icon: CreditCard },
			{ label: "Préstamos", href: ROUTES.APP.LOANS.ROOT, icon: HandCoins },
		],
	},
	{
		groupLabel: "Análisis",
		children: [{ label: "Estadísticas", href: ROUTES.APP.ANALYTICS, icon: TrendingUp }],
	},
	{
		groupLabel: "Sistema",
		children: [{ label: "Configuración", href: ROUTES.APP.SETTINGS.ROOT, icon: Settings }],
	},
];
