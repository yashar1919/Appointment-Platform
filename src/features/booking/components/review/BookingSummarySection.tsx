import { Edit3 } from "lucide-react";
import { ReactNode } from "react";

interface BookingSummarySectionProps {
  children: ReactNode;
  onEdit: () => void;
}

export function BookingSummarySection({
  children,
  onEdit,
}: BookingSummarySectionProps) {
  return (
    <div className="flex items-start justify-between gap-4 pb-5">
      {children}
      <button
        type="button"
        onClick={onEdit}
        className="text-xs text-(--theme-primary) hover:text-(--theme-primary-light) inline-flex items-center gap-1 min-h-10 px-2 cursor-pointer font-medium"
      >
        <Edit3 className="w-3.5 h-3.5" />
        <span>تغییر</span>
      </button>
    </div>
  );
}
