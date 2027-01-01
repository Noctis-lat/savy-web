import { Plus } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { CreateBill } from "@/components/bills/create-bill";
import { CreatePayment } from "@/components/payments/create-payment";
import { CreateSubscription } from "@/components/subscriptions/create-subscription";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PAYMENT_TYPE_STYLES, PAYMENT_TYPES } from "@/content/payments/paymentTypeStyles";
import { merge } from "@/utils/ui/mergeStyles";

type AddFixedPaymentMenuProps = {
	size?: React.ComponentProps<typeof Button>["size"];
	className?: string;
	align?: "start" | "center" | "end";
};

/**
 * "Agregar pago fijo" button: asks which type of fixed payment to add and opens the create
 * modal of that type (subscription, service or recurring expense).
 */
export const AddFixedPaymentMenu = ({
	size = "default",
	className,
	align = "end",
}: AddFixedPaymentMenuProps): React.ReactElement => {
	const [selectedType, setSelectedType] = useState<RecurringExpenseType | undefined>(undefined);

	const handleOpenChange =
		(type: RecurringExpenseType) =>
		(open: boolean): void => {
			setSelectedType(open ? type : undefined);
		};

	return (
		<>
			{/* Non-modal menu: a modal one would fight the create dialog for focus and pointer events. */}
			<DropdownMenu modal={false}>
				<DropdownMenuTrigger asChild>
					<Button
						size={size}
						className={className}
					>
						<Plus />
						Agregar pago fijo
					</Button>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					align={align}
					className="w-72"
				>
					<DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
						¿Qué pago quieres agregar?
					</DropdownMenuLabel>
					<DropdownMenuGroup>
						{PAYMENT_TYPES.map((type) => {
							const typeStyle = PAYMENT_TYPE_STYLES[type];
							const TypeIcon = typeStyle.icon;

							return (
								<DropdownMenuItem
									key={type}
									onSelect={() => setSelectedType(type)}
									className="items-start gap-3 py-2"
								>
									<span
										className={merge(
											"flex size-8 shrink-0 items-center justify-center rounded-lg",
											typeStyle.softBgClassName,
											typeStyle.textClassName,
										)}
									>
										<TypeIcon className="size-4 text-current" />
									</span>
									<span className="flex min-w-0 flex-col gap-0.5">
										<span className="text-sm font-medium text-foreground">{typeStyle.label}</span>
										<span className="text-xs text-muted-foreground">
											{typeStyle.pickerDescription}
										</span>
									</span>
								</DropdownMenuItem>
							);
						})}
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>

			<CreateSubscription
				open={selectedType === "SUBSCRIPTION"}
				onOpenChange={handleOpenChange("SUBSCRIPTION")}
			/>
			<CreateBill
				open={selectedType === "SERVICE"}
				onOpenChange={handleOpenChange("SERVICE")}
			/>
			<CreatePayment
				open={selectedType === "UNCLASSIFIED"}
				onOpenChange={handleOpenChange("UNCLASSIFIED")}
			/>
		</>
	);
};
