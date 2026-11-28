import { Clock } from "lucide-react";
import { Service } from "@/src/types/domain";
import { formatDuration } from "@/src/lib/formatting/dateTime";
import { BookingSummarySection } from "./BookingSummarySection";

interface BookingServiceSummaryProps {
  service: Service;
  onEdit: () => void;
}

export function BookingServiceSummary({
  service,
  onEdit,
}: BookingServiceSummaryProps) {
  return (
    <BookingSummarySection onEdit={onEdit}>
      <div className="flex items-start gap-3.5">
        <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#21242c] shrink-0 border border-[#2d313b]">
          <img
            src={service.image}
            alt={service.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1">
          <span className="text-[11px] text-[#8e8779]">خدمت انتخابی:</span>
          <h4 className="text-base font-bold text-[#f7f4ed]">{service.name}</h4>
          <div className="flex items-center gap-2 text-xs text-[#a09a8e]">
            <Clock className="w-3.5 h-3.5 text-(--theme-primary)" />
            <span>مدت تقریبی: {formatDuration(service.durationMinutes)}</span>
          </div>
        </div>
      </div>
    </BookingSummarySection>
  );
}
