import { Phone } from "lucide-react";
import { Customer } from "@/src/types/domain";
import { formatPhoneNumber } from "@/src/lib/formatting/persianNumbers";
import { BookingSummarySection } from "./BookingSummarySection";

interface BookingCustomerSummaryProps {
  customer: Customer;
  onEdit: () => void;
}

export function BookingCustomerSummary({
  customer,
  onEdit,
}: BookingCustomerSummaryProps) {
  return (
    <BookingSummarySection onEdit={onEdit}>
      <div className="space-y-2">
        <span className="text-[11px] text-[#8e8779]">مشخصات زیباجو:</span>
        <h4 className="text-sm sm:text-base font-bold text-[#f7f4ed] pt-1">
          {customer.fullName}
        </h4>
        <p className="text-xs text-[#a09a8e] flex items-center gap-2 font-mono">
          <Phone className="w-3.5 h-3.5 text-(--theme-primary)" />
          <span className="flex gap-1 items-center">
            تماس:
            <span dir="ltr" className="inline-block">
              {formatPhoneNumber(customer.phone)}
            </span>
          </span>
        </p>
        {customer.notes && (
          <p className="text-xs text-[#ded8cb] mt-1 mb-5 bg-[#1a1d25] p-2.5 rounded-lg border border-[#2d313b] flex items-center gap-1">
            <span className="text-[#8e8779] block text-[10px]">
              توضیحات شما:
            </span>
            {customer.notes}
          </p>
        )}
      </div>
    </BookingSummarySection>
  );
}
