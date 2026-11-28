import { ShieldCheck, Sparkles } from "lucide-react";
import {
  Service,
  Staff,
  TimeSlot,
  Customer,
  BusinessConfig,
} from "@/src/types/domain";
import { BookingCustomerSummary } from "./review/BookingCustomerSummary";
import { BookingPriceSummary } from "./review/BookingPriceSummary";
import { BookingReviewFooter } from "./review/BookingReviewFooter";
import { BookingScheduleSummary } from "./review/BookingScheduleSummary";
import { BookingServiceSummary } from "./review/BookingServiceSummary";
import { BookingStaffSummary } from "./review/BookingStaffSummary";

interface BookingReviewProps {
  business: BusinessConfig;
  service: Service;
  staff: Staff | null;
  allowAnyStaff: boolean;
  date: string;
  timeSlot: TimeSlot;
  customer: Customer;
  isSubmitting: boolean;
  onConfirmBooking: () => void;
  onEditSection: (
    section: "service" | "staff" | "datetime" | "customer",
  ) => void;
  onBack: () => void;
}

export function BookingReview({
  business,
  service,
  staff,
  allowAnyStaff,
  date,
  timeSlot,
  customer,
  isSubmitting,
  onConfirmBooking,
  onEditSection,
  onBack,
}: BookingReviewProps) {
  return (
    <div className="space-y-6 text-right">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold text-[#f7f4ed]">
          بازبینی و تایید نهایی نوبت
        </h2>
        <p className="text-xs sm:text-sm text-[#a09a8e]">
          لطفاً جزئیات نوبت خود را بررسی نمایید. در صورت تمایل می‌توانید هر بخش
          را پیش از ثبت قطعی ویرایش کنید.
        </p>
      </div>

      <div className="bg-[#14161c] rounded-2xl border border-(--theme-primary)/30 overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-[#21242c] via-[#2a2e3a] to-[#21242c] p-4 border-b border-[#2d313b] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-(--theme-primary)" />
            <span className="text-sm font-semibold text-[#f7f4ed]">
              خلاصه اطلاعات نوبت شما
            </span>
          </div>
          <span className="text-xs text-(--theme-primary)">آماده تایید</span>
        </div>

        <div className="p-4 sm:p-6 space-y-5 divide-y divide-[#232732]">
          <BookingServiceSummary
            service={service}
            onEdit={() => onEditSection("service")}
          />
          <BookingStaffSummary
            staff={staff}
            allowAnyStaff={allowAnyStaff}
            onEdit={() => onEditSection("staff")}
          />
          <BookingScheduleSummary
            business={business}
            date={date}
            timeSlot={timeSlot}
            onEdit={() => onEditSection("datetime")}
          />
          <BookingCustomerSummary
            customer={customer}
            onEdit={() => onEditSection("customer")}
          />
          <BookingPriceSummary business={business} service={service} />
        </div>

        <div className="p-3.5 bg-[#171a22] border-t border-[#262934] flex items-center gap-2 text-[11px] text-[#ded8cb]">
          <ShieldCheck className="w-4 h-4 text-(--theme-primary) shrink-0" />
          <span>
            امکان لغو یا تغییر زمان نوبت تا 24 ساعت قبل از طریق پنل کاربری یا تماس
            امکان‌پذیر است.
          </span>
        </div>
      </div>

      <BookingReviewFooter
        isSubmitting={isSubmitting}
        onConfirmBooking={onConfirmBooking}
        onBack={onBack}
      />
    </div>
  );
}
