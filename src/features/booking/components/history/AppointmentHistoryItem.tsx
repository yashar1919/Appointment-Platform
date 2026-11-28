import { Calendar, Clock, XCircle } from "lucide-react";
import { Appointment } from "@/src/types/domain";
import { formatCurrency } from "@/src/lib/formatting/currency";
import { toPersianDigits } from "@/src/lib/formatting/persianNumbers";
import { getAppointmentStatus } from "@/src/features/booking/utils/appointmentStatus";
import { AppointmentCancellationDialog } from "./AppointmentCancellationDialog";

interface AppointmentHistoryItemProps {
  appointment: Appointment;
  pendingCancellationId: string | null;
  onRequestCancellation: (appointmentId: string) => void;
  onCancelCancellation: () => void;
  onConfirmCancellation: (appointment: Appointment) => void;
}

export function AppointmentHistoryItem({
  appointment,
  pendingCancellationId,
  onRequestCancellation,
  onCancelCancellation,
  onConfirmCancellation,
}: AppointmentHistoryItemProps) {
  const {
    canCancel,
    cancellationRequiresPhone,
    appointmentStatus,
    statusClass,
  } = getAppointmentStatus(appointment);

  return (
    <div className="p-4 rounded-xl bg-[#1a1d25] border border-[#2d313b] space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono text-(--theme-primary)">
            کد پیگیری: {appointment.referenceCode}
          </span>
          <h4 className="text-sm font-bold text-[#f7f4ed] mt-1">
            {appointment.service.name}
          </h4>
          <p className="text-xs text-[#a09a8e]">
            متخصص: {appointment.staff?.name || "اولین متخصص در دسترس"}
          </p>
        </div>
        <span
          className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${statusClass}`}
        >
          {appointmentStatus}
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs text-[#b5ada0] pt-1">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-(--theme-primary)" />
          {appointment.dateFormatted}
        </span>
        <span>·</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-(--theme-primary)" />
          ساعت {toPersianDigits(appointment.timeSlot)}
        </span>
      </div>

      <div className="pt-2 border-t border-[#262934] flex items-center justify-between text-xs">
        <span className="font-semibold text-[#f7f4ed]">
          {formatCurrency(appointment.totalPrice, appointment.currency)}
        </span>

        {canCancel && cancellationRequiresPhone && (
          <button
            type="button"
            disabled
            title={`برای لغو نوبت‌های کمتر از ۲۴ ساعت، لطفاً با شماره ${appointment.businessPhone} تماس بگیرید.`}
            className="flex cursor-not-allowed items-center gap-1 text-red-300 opacity-50"
          >
            <XCircle className="h-3.5 w-3.5" />
            <span>لغو نوبت</span>
          </button>
        )}

        {canCancel &&
          !cancellationRequiresPhone &&
          (pendingCancellationId === appointment.id ? (
            <AppointmentCancellationDialog
              appointment={appointment}
              onCancel={onCancelCancellation}
              onConfirm={() => onConfirmCancellation(appointment)}
            />
          ) : (
            <button
              type="button"
              onClick={() => onRequestCancellation(appointment.id)}
              className="text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>لغو نوبت</span>
            </button>
          ))}
      </div>
    </div>
  );
}
