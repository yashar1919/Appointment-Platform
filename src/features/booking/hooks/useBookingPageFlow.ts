import { useEffect, useMemo } from "react";
import { useBookingAvailability } from "@/src/features/booking/hooks/useBookingAvailability";
import {
  getNextBookingStep,
  isFlowStepEnabled,
} from "@/src/features/booking/lib/bookingFlow";
import { BookingStep } from "@/src/features/booking/types";
import { BusinessConfig, Service, Staff, TimeSlot } from "@/src/types/domain";

interface UseBookingPageFlowParams {
  tenant: BusinessConfig | null;
  currentStep: BookingStep;
  selectedService: Service | null;
  selectedStaff: Staff | null;
  selectedDate: string | null;
  selectedTimeSlot: TimeSlot | null;
  selectService: (service: Service | null) => void;
  selectDate: (date: string | null) => void;
  selectTimeSlot: (slot: TimeSlot | null) => void;
  setStep: (step: BookingStep) => void;
}

export function useBookingPageFlow({
  tenant,
  currentStep,
  selectedService,
  selectedStaff,
  selectedDate,
  selectedTimeSlot,
  selectService,
  selectDate,
  selectTimeSlot,
  setStep,
}: UseBookingPageFlowParams) {
  const flow = tenant?.booking.flow;
  const showDateSelection = flow?.showDateSelection !== false;
  const showTimeSelection = flow?.showTimeSelection !== false;
  const activeServices = useMemo(
    () => tenant?.services.filter((service) => service.active !== false) || [],
    [tenant],
  );

  const { availableDates, timeSlots, isAvailabilityLoading } =
    useBookingAvailability({
      tenant,
      selectedStaff,
      selectedService,
      selectedDate,
    });

  useEffect(() => {
    if (availableDates.length > 0 && !selectedDate) {
      selectDate(
        availableDates.find((day) => day.isAvailable)?.dateString || null,
      );
    }
  }, [availableDates, selectedDate, selectDate]);

  useEffect(() => {
    if (!showTimeSelection && timeSlots.length > 0 && !selectedTimeSlot) {
      selectTimeSlot(timeSlots.find((slot) => slot.isAvailable) || null);
    }
  }, [showTimeSelection, timeSlots, selectedTimeSlot, selectTimeSlot]);

  const allowAnyStaffOption = tenant?.booking.allowAnyStaff === true;
  const requireStaff = Boolean(
    tenant?.booking.flow?.showStaffSelection !== false &&
    tenant?.booking.requireStaffSelection &&
    tenant?.staff.filter(
      (staff) =>
        staff.active !== false &&
        (!selectedService?.staffIds ||
          selectedService.staffIds.includes(staff.id)),
    ).length > 1,
  );

  const eligibleStaff =
    tenant?.staff.filter(
      (staff) =>
        staff.active !== false &&
        (!selectedService?.staffIds ||
          selectedService.staffIds.includes(staff.id)),
    ) || [];

  useEffect(() => {
    if (!tenant || currentStep !== "service" || activeServices.length !== 1)
      return;
    selectService(activeServices[0]);
    setStep(getNextBookingStep(tenant, "service") || "review");
  }, [activeServices, currentStep, tenant, selectService, setStep]);

  useEffect(() => {
    if (
      !tenant ||
      currentStep !== "service" ||
      isFlowStepEnabled(flow, "service")
    )
      return;
    if (activeServices.length > 0 && !selectedService)
      selectService(activeServices[0]);
    setStep(getNextBookingStep(tenant, "service") || "review");
  }, [
    activeServices,
    currentStep,
    tenant,
    flow,
    selectedService,
    selectService,
    setStep,
  ]);

  useEffect(() => {
    if (
      tenant &&
      !isFlowStepEnabled(flow, "service") &&
      activeServices.length > 0 &&
      !selectedService
    ) {
      selectService(activeServices[0]);
    }
  }, [activeServices, tenant, flow, selectedService, selectService]);

  return {
    flow,
    showDateSelection,
    showTimeSelection,
    activeServices,
    availableDates,
    timeSlots,
    isAvailabilityLoading,
    allowAnyStaffOption,
    requireStaff,
    eligibleStaff,
  };
}
