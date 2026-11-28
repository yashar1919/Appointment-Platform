import { FormEvent, useEffect, useState } from "react";
import { repositories } from "@/src/services/repositories";
import { Appointment } from "@/src/types/domain";

interface UseAppointmentHistoryParams {
  isOpen: boolean;
  tenantSlug: string;
}

export function useAppointmentHistory({
  isOpen,
  tenantSlug,
}: UseAppointmentHistoryParams) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [pendingCancellationId, setPendingCancellationId] = useState<
    string | null
  >(null);
  const [showLookupForm, setShowLookupForm] = useState(false);
  const [lookupCode, setLookupCode] = useState("");
  const [lookupPhone, setLookupPhone] = useState("");
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const [cancelError, setCancelError] = useState("");

  const loadList = async () => {
    const list = await repositories.appointmentRepository.list(tenantSlug);
    setAppointments(list);
  };

  useEffect(() => {
    if (isOpen) {
      loadList();
      setShowLookupForm(false);
      setLookupError("");
      setCancelError("");
    } else {
      setPendingCancellationId(null);
      setLookupCode("");
      setLookupPhone("");
    }
  }, [isOpen, tenantSlug]);

  const handleCancel = async (appointment: Appointment) => {
    setCancelError("");

    try {
      const success = await repositories.appointmentRepository.cancel(
        tenantSlug,
        appointment,
      );

      if (!success) {
        throw new Error("Cancellation rejected");
      }

      setPendingCancellationId(null);
      await loadList();
    } catch (error) {
      setPendingCancellationId(null);
      const message =
        error instanceof Error
          ? error.message
          : "لغو این نوبت امکان‌پذیر نیست.";
      setCancelError(message);
      alert(message);
    }
  };

  const handleLookupSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!lookupCode || !lookupPhone) return;

    setIsLookingUp(true);
    setLookupError("");

    try {
      const foundAppointment = await repositories.appointmentRepository.lookup(
        tenantSlug,
        lookupCode,
        lookupPhone,
      );

      if (foundAppointment) {
        setAppointments((previousAppointments) => {
          const exists = previousAppointments.some(
            (appointment) =>
              appointment.referenceCode === foundAppointment.referenceCode,
          );
          return exists
            ? previousAppointments
            : [foundAppointment, ...previousAppointments];
        });
        setShowLookupForm(false);
        setLookupCode("");
        setLookupPhone("");
      } else {
        setLookupError("نوبتی با این کد رهگیری و شماره موبایل یافت نشد.");
      }
    } catch {
      setLookupError("خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLookingUp(false);
    }
  };

  return {
    appointments,
    pendingCancellationId,
    setPendingCancellationId,
    showLookupForm,
    setShowLookupForm,
    lookupCode,
    setLookupCode,
    lookupPhone,
    setLookupPhone,
    isLookingUp,
    lookupError,
    setLookupError,
    cancelError,
    handleCancel,
    handleLookupSubmit,
  };
}
