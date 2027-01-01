import { AlertCircle, Repeat, SearchX } from "lucide-react";
import type React from "react";
import { Empty } from "@/components/design-system/patterns/feedback/empty";
import { GlassCard } from "@/components/design-system/patterns/glass-card";
import { AddFixedPaymentMenu } from "@/components/payments/add-fixed-payment-menu";
import { FixedPaymentRow } from "@/components/payments/fixed-payment-row";
import { PAYMENTS_SECTION_TITLES } from "@/content/payments/paymentsFiltersContent";
import { usePayments } from "@/hooks/payments/usePayments";
import { usePaymentsController } from "@/storage/payments/paymentsController";
import { GeneralListSkeleton } from "./components/general-list-skeleton";

/** Every fixed payment after filters, search and sort, with its loading, error and empty states. */
export const GeneralList = (): React.ReactElement => {
	const { visiblePayments, nextCharges, today, hasAnyPayment, isLoading, isError, refetch } =
		usePayments();
	const sortBy = usePaymentsController((state) => state.paymentsFilters.sortBy);
	const resetFilters = usePaymentsController((state) => state.resetFilters);

	if (isLoading) {
		return <GeneralListSkeleton />;
	}

	if (isError) {
		return (
			<GlassCard>
				<Empty
					icon={AlertCircle}
					title="No pudimos cargar tus pagos fijos"
					description="Revisa tu conexión e inténtalo de nuevo."
					action={{ label: "Reintentar", onClick: refetch }}
				/>
			</GlassCard>
		);
	}

	if (!hasAnyPayment) {
		return (
			<GlassCard>
				<Empty
					icon={Repeat}
					title="Sin pagos fijos"
					description="Registra tus suscripciones, servicios y gastos recurrentes. Savy te dice cuánto pagas al mes y cuándo es el próximo cobro."
					action={<AddFixedPaymentMenu align="center" />}
				/>
			</GlassCard>
		);
	}

	if (visiblePayments.length === 0) {
		return (
			<GlassCard>
				<Empty
					icon={SearchX}
					title="Sin resultados para estos filtros"
					description="Prueba con otra búsqueda o cambia los filtros."
					action={{ label: "Limpiar filtros", onClick: resetFilters }}
				/>
			</GlassCard>
		);
	}

	return (
		<section className="flex flex-col gap-2">
			<div className="flex items-baseline gap-2 px-1">
				<h2 className="text-sm font-semibold text-foreground">{PAYMENTS_SECTION_TITLES[sortBy]}</h2>
				<span className="text-sm tabular-nums text-muted-foreground">{visiblePayments.length}</span>
			</div>
			<GlassCard className="gap-0 overflow-hidden p-0">
				{visiblePayments.map((recurringExpense) => (
					<FixedPaymentRow
						key={recurringExpense.id}
						recurringExpense={recurringExpense}
						nextChargeDate={nextCharges.get(recurringExpense.id)}
						today={today}
						showTypeTag
					/>
				))}
			</GlassCard>
		</section>
	);
};
