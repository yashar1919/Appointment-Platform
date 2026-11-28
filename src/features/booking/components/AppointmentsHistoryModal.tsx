import { AlertCircle, Search } from "lucide-react";
import { Dialog } from "@/src/components/ui/Dialog";
import { Appointment } from "@/src/types/domain";
import { useAppointmentHistory } from "@/src/features/booking/hooks/useAppointmentHistory";
import { AppointmentHistoryList } from "./history/AppointmentHistoryList";
import { AppointmentLookupForm } from "./history/AppointmentLookupForm";

interface AppointmentsHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenantSlug: string;
}

export function AppointmentsHistoryModal({
  isOpen,
  onClose,
  tenantSlug,
}: AppointmentsHistoryModalProps) {
  const history = useAppointmentHistory({ isOpen, tenantSlug });

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="نوبت‌های ثبت‌شده شما"
      description="تاریخچه و وضعیت نوبت‌های رزرو شده در این کسب‌وکار"
    >
      <div className="space-y-4 text-right">
        {history.cancelError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-red-900/20 p-3 text-xs text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{history.cancelError}</span>
          </div>
        )}

        {!history.showLookupForm ? (
          <button
            onClick={() => history.setShowLookupForm(true)}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-(--theme-primary) hover:bg-[#1a1d25] rounded-lg transition-colors border border-dashed border-[#2d313b]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>پیگیری نوبت با کد رهگیری و شماره موبایل</span>
          </button>
        ) : (
          <AppointmentLookupForm
            lookupCode={history.lookupCode}
            lookupPhone={history.lookupPhone}
            isLookingUp={history.isLookingUp}
            lookupError={history.lookupError}
            onLookupCodeChange={history.setLookupCode}
            onLookupPhoneChange={history.setLookupPhone}
            onSubmit={history.handleLookupSubmit}
            onCancel={() => {
              history.setShowLookupForm(false);
              history.setLookupError("");
            }}
          />
        )}

        <AppointmentHistoryList
          appointments={history.appointments}
          showLookupForm={history.showLookupForm}
          pendingCancellationId={history.pendingCancellationId}
          onRequestCancellation={history.setPendingCancellationId}
          onCancelCancellation={() => history.setPendingCancellationId(null)}
          onConfirmCancellation={(appointment: Appointment) =>
            history.handleCancel(appointment)
          }
        />
      </div>
    </Dialog>
  );
}
