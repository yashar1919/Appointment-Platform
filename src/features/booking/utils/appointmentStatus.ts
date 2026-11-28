import { Appointment } from "@/src/types/domain";

type AppointmentWithStart = Appointment & {
  starts_at?: string;
};

export interface AppointmentStatusView {
  isCancelled: boolean;
  isPast: boolean;
  canCancel: boolean;
  cancellationRequiresPhone: boolean;
  appointmentStatus: string;
  statusClass: string;
}

function getAppointmentStart(appointment: Appointment): Date | null {
  const appointmentWithStart = appointment as AppointmentWithStart;
  const startsAt =
    appointmentWithStart.starts_at ||
    `${appointment.date}T${appointment.timeSlot.replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)),
    )}`;
  const parsedDate = new Date(startsAt);

  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

export function getAppointmentStatus(
  appointment: Appointment,
  now: Date = new Date(),
): AppointmentStatusView {
  const isCancelled = appointment.status === "cancelled";
  const appointmentStart = getAppointmentStart(appointment);
  const isPast = appointmentStart ? appointmentStart < now : false;
  const isWithin24Hours = appointmentStart
    ? appointmentStart <= new Date(now.getTime() + 24 * 60 * 60 * 1000)
    : false;
  const canCancel = !isCancelled && !isPast;
  const cancellationRequiresPhone = canCancel && isWithin24Hours;
  const appointmentStatus = isCancelled
    ? "لغو شده"
    : isPast
      ? "انجام شده"
      : "تایید شده";
  const statusClass = isCancelled
    ? "bg-red-900/30 text-red-300 border-red-800/40"
    : isPast
      ? "bg-emerald-950/40 text-emerald-300 border-emerald-800/40"
      : "bg-sky-950/40 text-sky-300 border-sky-800/40";

  return {
    isCancelled,
    isPast,
    canCancel,
    cancellationRequiresPhone,
    appointmentStatus,
    statusClass,
  };
}
