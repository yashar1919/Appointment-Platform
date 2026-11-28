import { Calendar, MapPin } from "lucide-react";
import { BusinessConfig, TimeSlot } from "@/src/types/domain";
import { formatFullJalaliDate } from "@/src/lib/formatting/dateTime";
import { BookingSummarySection } from "./BookingSummarySection";

interface BookingScheduleSummaryProps {
  business: BusinessConfig;
  date: string;
  timeSlot: TimeSlot;
  onEdit: () => void;
}

export function BookingScheduleSummary({
  business,
  date,
  timeSlot,
  onEdit,
}: BookingScheduleSummaryProps) {
  return (
    <BookingSummarySection onEdit={onEdit}>
      <div className="space-y-1.5">
        <span className="text-[11px] text-[#8e8779]">زمان مراجعه حضوری:</span>
        <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#f7f4ed] py-2">
          <Calendar className="w-4 h-4 text-(--theme-primary)" />
          <span>{formatFullJalaliDate(date)}</span>
          <span className="text-(--theme-primary)">· ساعت {timeSlot.time}</span>
        </div>
        <p className="text-[11px] text-[#a09a8e] flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#9a9488]" />
          <span>{business.locations[0]?.address}</span>
        </p>
      </div>
    </BookingSummarySection>
  );
}
