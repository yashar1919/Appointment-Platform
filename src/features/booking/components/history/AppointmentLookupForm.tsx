import { AlertCircle } from "lucide-react";
import { FormEvent } from "react";

interface AppointmentLookupFormProps {
  lookupCode: string;
  lookupPhone: string;
  isLookingUp: boolean;
  lookupError: string;
  onLookupCodeChange: (value: string) => void;
  onLookupPhoneChange: (value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
}

export function AppointmentLookupForm({
  lookupCode,
  lookupPhone,
  isLookingUp,
  lookupError,
  onLookupCodeChange,
  onLookupPhoneChange,
  onSubmit,
  onCancel,
}: AppointmentLookupFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="p-4 bg-[#1a1d25] rounded-xl border border-[#2d313b] space-y-3"
    >
      <div>
        <label className="block text-xs text-[#a09a8e] mb-1">
          کد رهگیری (مثال: APT-XXXX)
        </label>
        <input
          type="text"
          value={lookupCode}
          onChange={(event) => onLookupCodeChange(event.target.value)}
          className="w-full bg-[#0b0c0f] border border-[#2d313b] rounded-lg px-3 py-2 text-sm text-[#f7f4ed] focus:border-(--theme-primary) outline-none"
          placeholder="APT-..."
          required
        />
      </div>
      <div>
        <label className="block text-xs text-[#a09a8e] mb-1">
          شماره موبایل ثبت‌شده
        </label>
        <input
          type="tel"
          value={lookupPhone}
          onChange={(event) => onLookupPhoneChange(event.target.value)}
          className="w-full bg-[#0b0c0f] border border-[#2d313b] rounded-lg px-3 py-2 text-sm text-[#f7f4ed] focus:border-(--theme-primary) outline-none"
          placeholder="0912..."
          required
        />
      </div>

      {lookupError && (
        <div className="flex items-center gap-2 text-xs text-red-400 bg-red-900/20 p-2 rounded-lg">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{lookupError}</span>
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 text-xs text-[#b5ada0] border border-[#2d313b] rounded-lg hover:bg-[#21242c]"
        >
          انصراف
        </button>
        <button
          type="submit"
          disabled={isLookingUp}
          className="flex-1 py-2 text-xs font-bold bg-(--theme-primary) text-[#0b0c0f] rounded-lg hover:bg-(--theme-primary-light) disabled:opacity-50"
        >
          {isLookingUp ? "در حال جستجو..." : "جستجو"}
        </button>
      </div>
    </form>
  );
}
