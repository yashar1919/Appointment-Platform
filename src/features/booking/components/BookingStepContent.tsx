import { BookingProgress } from "@/src/features/booking/components/BookingProgress";
import { BookingStepRenderer } from "@/src/features/booking/components/steps/BookingStepRenderer";
import { useCustomerFormBridge } from "@/src/features/booking/hooks/useCustomerFormBridge";
import { BookingStep } from "@/src/features/booking/types";
import { AvailableDates } from "@/src/features/booking/hooks/useBookingAvailability";
import {
  BusinessConfig,
  Customer,
  Service,
  Staff,
  TimeSlot,
} from "@/src/types/domain";

interface BookingStepContentProps {
  tenant: BusinessConfig;
  currentStep: BookingStep;
  selectedService: Service | null;
  selectedStaff: Staff | null;
  allowAnyStaff: boolean;
  availableDates: AvailableDates;
  selectedDate: string | null;
  timeSlots: TimeSlot[];
  selectedTimeSlot: TimeSlot | null;
  customer: Customer | null;
  isSubmitting: boolean;
  isAvailabilityLoading: boolean;
  activeServices: Service[];
  eligibleStaff: Staff[];
  allowAnyStaffOption: boolean;
  requireStaff: boolean;
  showDateSelection: boolean;
  showTimeSelection: boolean;
  onStepChange: (step: BookingStep) => void;
  onSelectService: (service: Service) => void;
  onSelectStaff: (staff: Staff | null, anyStaff?: boolean) => void;
  onSelectDate: (date: string | null) => void;
  onSelectTimeSlot: (slot: TimeSlot | null) => void;
  onCustomerValidityChange: (isValid: boolean) => void;
  onSubmitCustomer: (customer: Customer) => void;
  onConfirmBooking: () => void;
}

export function BookingStepContent({
  tenant,
  currentStep,
  selectedService,
  selectedStaff,
  allowAnyStaff,
  availableDates,
  selectedDate,
  timeSlots,
  selectedTimeSlot,
  customer,
  isSubmitting,
  isAvailabilityLoading,
  activeServices,
  eligibleStaff,
  allowAnyStaffOption,
  requireStaff,
  showDateSelection,
  showTimeSelection,
  onStepChange,
  onSelectService,
  onSelectStaff,
  onSelectDate,
  onSelectTimeSlot,
  onCustomerValidityChange,
  onSubmitCustomer,
  onConfirmBooking,
}: BookingStepContentProps) {
  const { handleMobileAdvance } = useCustomerFormBridge({
    tenant,
    currentStep,
    onStepChange,
  });

  return (
    <>
      <BookingProgress
        currentStep={currentStep}
        requireStaff={requireStaff}
        flow={tenant.booking.flow}
        onStepClick={onStepChange}
      />
      <main
        id="booking-flow-container"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10"
      >
        <BookingStepRenderer
          tenant={tenant}
          currentStep={currentStep}
          selectedService={selectedService}
          selectedStaff={selectedStaff}
          allowAnyStaff={allowAnyStaff}
          availableDates={availableDates}
          selectedDate={selectedDate}
          timeSlots={timeSlots}
          selectedTimeSlot={selectedTimeSlot}
          customer={customer}
          isSubmitting={isSubmitting}
          isAvailabilityLoading={isAvailabilityLoading}
          activeServices={activeServices}
          eligibleStaff={eligibleStaff}
          allowAnyStaffOption={allowAnyStaffOption}
          requireStaff={requireStaff}
          showDateSelection={showDateSelection}
          showTimeSelection={showTimeSelection}
          onSelectService={onSelectService}
          onSelectStaff={onSelectStaff}
          onSelectDate={onSelectDate}
          onSelectTimeSlot={onSelectTimeSlot}
          onCustomerValidityChange={onCustomerValidityChange}
          onSubmitCustomer={onSubmitCustomer}
          onConfirmBooking={onConfirmBooking}
          onStepChange={onStepChange}
          onMobileAdvance={handleMobileAdvance}
        />
      </main>
    </>
  );
}
