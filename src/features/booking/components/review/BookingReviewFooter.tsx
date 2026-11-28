import { ArrowRight, Check } from "lucide-react";

interface BookingReviewFooterProps {
  isSubmitting: boolean;
  onConfirmBooking: () => void;
  onBack: () => void;
}

export function BookingReviewFooter({
  isSubmitting,
  onConfirmBooking,
  onBack,
}: BookingReviewFooterProps) {
  return (
    <div className="pt-2 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="min-h-12 px-5 py-2.5 rounded-xl border border-[#2d313b] hover:bg-[#21242c] text-xs sm:text-sm font-medium text-[#ded8cb] transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4" />
          مرحله قبل
        </span>
      </button>

      <button
        type="button"
        disabled={isSubmitting}
        onClick={onConfirmBooking}
        className="min-h-12 px-8 py-3 rounded-xl bg-(--theme-primary) hover:bg-(--theme-primary-light) text-xs sm:text-sm font-bold text-[#0b0c0f] transition-all shadow-[0_4px_20px_rgb(var(--theme-primary-rgb)/0.35)] cursor-pointer flex items-center gap-2"
      >
        {isSubmitting ? (
          <span>در حال ثبت نوبت...</span>
        ) : (
          <>
            <Check className="w-5 h-5" />
            <span>تایید نهایی و ثبت رزرو نوبت</span>
          </>
        )}
      </button>
    </div>
  );
}
