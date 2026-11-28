import { Appointment } from "@/src/types/domain";
import { AppointmentHistoryItem } from "./AppointmentHistoryItem";

interface AppointmentHistoryListProps {
  appointments: Appointment[];
  showLookupForm: boolean;
  pendingCancellationId: string | null;
  onRequestCancellation: (appointmentId: string) => void;
  onCancelCancellation: () => void;
  onConfirmCancellation: (appointment: Appointment) => void;
}

export function AppointmentHistoryList({
  appointments,
  showLookupForm,
  pendingCancellationId,
  onRequestCancellation,
  onCancelCancellation,
  onConfirmCancellation,
}: AppointmentHistoryListProps) {
  if (appointments.length === 0 && !showLookupForm) {
    return (
      <div className="text-center py-10 space-y-2 bg-[#1a1d25] rounded-xl border border-[#2d313b]">
        <p className="text-sm text-[#ded8cb]">
          هنوز نوبتی برای شما ثبت نشده است.
        </p>
        <p className="text-xs text-[#8e8779]">
          پس از انتخاب خدمت و زمان، نوبت شما در این بخش قابل پیگیری خواهد بود.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[60vh] overflow-y-auto no-scrollbar">
      {appointments.map((appointment) => (
        <AppointmentHistoryItem
          key={appointment.id}
          appointment={appointment}
          pendingCancellationId={pendingCancellationId}
          onRequestCancellation={onRequestCancellation}
          onCancelCancellation={onCancelCancellation}
          onConfirmCancellation={onConfirmCancellation}
        />
      ))}
    </div>
  );
}
