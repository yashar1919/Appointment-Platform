import { useCallback } from "react";
import { NavigateFunction } from "react-router-dom";
import { repositories } from "@/src/services/repositories";
import { USE_MOCK_DATA } from "@/src/services/api/httpClient";
import { Appointment } from "@/src/types/domain";
import {
  BusinessConfig,
  Customer,
  Service,
  Staff,
  TimeSlot,
} from "@/src/types/domain";

interface UseBookingSubmissionParams {
  tenant: BusinessConfig | null;
  service: Service | null;
  staff: Staff | null;
  allowAnyStaff: boolean;
  date: string | null;
  timeSlot: TimeSlot | null;
  customer: Customer | null;
  navigate: NavigateFunction;
  setSubmitting: (isSubmitting: boolean) => void;
  setLastConfirmedAppointment: (appointment: Appointment | null) => void;
}

export function useBookingSubmission({
  tenant,
  service,
  staff,
  allowAnyStaff,
  date,
  timeSlot,
  customer,
  navigate,
  setSubmitting,
  setLastConfirmedAppointment,
}: UseBookingSubmissionParams) {
  return useCallback(() => {
    if (!tenant || !service || !date || !timeSlot || !customer) return;
    setSubmitting(true);
    repositories.appointmentRepository
      .create({
        tenantSlug: tenant.slug,
        serviceId: service.id,
        staffId: allowAnyStaff ? undefined : staff?.id,
        locationId: tenant.locations[0]?.id,
        date,
        time: timeSlot.time,
        customer,
      })
      .then((appointment) => {
        setLastConfirmedAppointment(appointment);
        if (USE_MOCK_DATA) {
          alert(
            `پیامک تایید به صورت شبیه‌سازی شده ارسال شد (کد رهگیری: ${appointment.referenceCode})`,
          );
        }
        navigate(`/success/${appointment.id}`);
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        alert(`خطا در رزرو: ${message}`);
      })
      .finally(() => setSubmitting(false));
  }, [
    tenant,
    service,
    staff,
    allowAnyStaff,
    date,
    timeSlot,
    customer,
    navigate,
    setSubmitting,
    setLastConfirmedAppointment,
  ]);
}
