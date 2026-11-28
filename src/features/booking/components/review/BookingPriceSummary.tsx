import { BusinessConfig, Service } from "@/src/types/domain";
import { formatCurrency } from "@/src/lib/formatting/currency";

interface BookingPriceSummaryProps {
  business: BusinessConfig;
  service: Service;
}

export function BookingPriceSummary({
  business,
  service,
}: BookingPriceSummaryProps) {
  return (
    <div className="flex items-center justify-between pb-5">
      <div>
        <span className="text-xs text-[#8e8779]">مبلغ کل خدمت:</span>
        <div className="text-xl sm:text-2xl font-black text-(--theme-primary) mt-0.5">
          {formatCurrency(service.price, business.currency)}
        </div>
      </div>

      <div className="text-left text-xs text-[#8e8779]">
        <span className="block text-[#4ade80] font-medium mb-1">
          {business.content?.policies?.payment ||
            "نحوه پرداخت توسط کسب‌وکار اعلام می‌شود."}
        </span>
        <span>
          {business.content?.policies?.cancellation ||
            "شرایط تغییر یا لغو را بررسی کنید."}
        </span>
      </div>
    </div>
  );
}
