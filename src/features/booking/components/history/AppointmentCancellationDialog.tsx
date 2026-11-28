import { Appointment } from "@/src/types/domain";

interface AppointmentCancellationDialogProps {
  appointment: Appointment;
  onCancel: () => void;
  onConfirm: () => void;
}

export function AppointmentCancellationDialog({
  onCancel,
  onConfirm,
}: AppointmentCancellationDialogProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <span className="text-[11px] text-[#ded8cb]">لغو این نوبت؟</span>
      <button
        type="button"
        onClick={onCancel}
        className="rounded-lg border border-[#2d313b] px-3 py-1.5 text-[11px] text-[#b5ada0] hover:bg-[#21242c]"
      >
        انصراف
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="rounded-lg bg-red-900/50 px-3 py-1.5 text-[11px] font-semibold text-red-200 hover:bg-red-900/70 flex items-center gap-1"
      >
        تایید لغو
      </button>
    </div>
  );
}
