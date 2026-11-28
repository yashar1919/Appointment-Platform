import { User } from "lucide-react";
import { Staff } from "@/src/types/domain";
import { BookingSummarySection } from "./BookingSummarySection";

interface BookingStaffSummaryProps {
  staff: Staff | null;
  allowAnyStaff: boolean;
  onEdit: () => void;
}

export function BookingStaffSummary({
  staff,
  allowAnyStaff,
  onEdit,
}: BookingStaffSummaryProps) {
  const staffDisplayName = allowAnyStaff
    ? "اولین ارائه‌دهنده در دسترس"
    : staff?.name || "ارائه‌دهنده تخصیص داده نشده";

  const staffRole = allowAnyStaff
    ? "تخصیص هوشمند توسط مدیریت سالن"
    : staff?.role || "ارائه‌دهنده خدمت";

  return (
    <BookingSummarySection onEdit={onEdit}>
      <div className="flex items-start gap-3.5">
        <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#21242c] shrink-0 border border-(--theme-primary)/25 flex items-center justify-center">
          {staff?.avatar ? (
            <img
              src={staff.avatar}
              alt={staffDisplayName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-6 h-6 text-(--theme-primary)" />
          )}
        </div>
        <div className="space-y-0.5">
          <span className="text-[11px] text-[#8e8779]">ارائه‌دهنده خدمت:</span>
          <h4 className="text-sm sm:text-base font-bold text-[#f7f4ed]">
            {staffDisplayName}
          </h4>
          <p className="text-xs text-[#a09a8e]">{staffRole}</p>
        </div>
      </div>
    </BookingSummarySection>
  );
}
