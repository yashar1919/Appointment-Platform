import { ArrowLeft, ArrowRight } from "lucide-react";
import { BusinessConfig } from "@/src/types/domain";
import { BookingStep } from "@/src/features/booking/types";
import {
  getFirstBookingStep,
  getNextBookingStep,
} from "@/src/features/booking/lib/bookingFlow";

interface BookingNavigationProps {
  tenant: BusinessConfig;
  selectedDate: string | null;
  selectedTimeSlotId: string | null;
  onStepChange: (step: BookingStep) => void;
}

export function BookingNavigation({
  tenant,
  selectedDate,
  selectedTimeSlotId,
  onStepChange,
}: BookingNavigationProps) {
  return (
    <div className="pt-4 flex items-center justify-between gap-3 border-t border-[#262934]">
      <button
        type="button"
        onClick={() => onStepChange(getFirstBookingStep(tenant))}
        className="min-h-12 px-5 py-2 rounded-xl border border-[#2d313b] hover:bg-[#21242c] text-xs sm:text-sm font-medium text-[#ded8cb] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4" />
          مرحله قبل
        </span>
      </button>
      <button
        type="button"
        disabled={!selectedDate || !selectedTimeSlotId}
        onClick={() =>
          onStepChange(getNextBookingStep(tenant, "datetime") || "review")
        }
        className="min-h-12 px-5 py-2 rounded-xl bg-(--theme-primary) hover:bg-(--theme-primary-light) disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-bold text-[#0b0c0f] transition-all shadow-[0_4px_16px_rgb(var(--theme-primary-rgb)/0.25)] cursor-pointer"
      >
        <span className="flex items-center gap-2">
          مرحله بعد
          <ArrowLeft className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
