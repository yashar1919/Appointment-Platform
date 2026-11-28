import { ArrowLeft } from "lucide-react";
import { Service } from "@/src/types/domain";

interface ServiceStepFooterProps {
  selectedService: Service | null;
  onAdvance: () => void;
}

export function ServiceStepFooter({
  selectedService,
  onAdvance,
}: ServiceStepFooterProps) {
  return (
    <div className="hidden sm:flex mt-8 items-center justify-between gap-6 rounded-2xl border border-[#2d313b] bg-[#14161c] p-4 sm:p-5">
      <div className="min-w-0 text-right">
        {selectedService ? (
          <>
            <p className="text-[11px] text-[#8e8779]">خدمت انتخاب‌شده</p>
            <p className="mt-1 truncate text-sm font-bold text-[#f7f4ed]">
              {selectedService.name}
            </p>
          </>
        ) : (
          <p className="text-xs text-[#8e8779]">
            برای ادامه، ابتدا یکی از خدمات را انتخاب کنید.
          </p>
        )}
      </div>
      <button
        type="button"
        disabled={!selectedService}
        onClick={onAdvance}
        className="min-h-12 shrink-0 rounded-xl bg-(--theme-primary) px-6 py-2.5 text-xs font-bold text-[#0b0c0f] shadow-[0_4px_16px_rgb(var(--theme-primary-rgb)/0.25)] transition-all hover:bg-(--theme-primary-light) disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>انتخاب متخصص</span>
        <ArrowLeft className="mr-2 inline-block h-4 w-4 align-middle" />
      </button>
    </div>
  );
}
