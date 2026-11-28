import { BookingReview } from "@/src/features/booking/components/BookingReview";
import { CustomerForm } from "@/src/features/booking/components/CustomerForm";
import { DateScroller } from "@/src/features/booking/components/DateScroller";
import { ServiceGrid } from "@/src/features/booking/components/ServiceGrid";
import { StaffSelector } from "@/src/features/booking/components/StaffSelector";
import { TimeSlotPicker } from "@/src/features/booking/components/TimeSlotPicker";
import { AvailableDates } from "@/src/features/booking/hooks/useBookingAvailability";
import { BookingStep } from "@/src/features/booking/types";
import {
  BusinessConfig,
  Customer,
  Service,
  Staff,
  TimeSlot,
} from "@/src/types/domain";
import {
  getFirstBookingStep,
  getNextBookingStep,
} from "@/src/features/booking/lib/bookingFlow";
import { BookingNavigation } from "./BookingNavigation";
import { ServiceStepFooter } from "./ServiceStepFooter";

export interface BookingStepRendererProps {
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
  onSelectService: (service: Service) => void;
  onSelectStaff: (staff: Staff | null, anyStaff?: boolean) => void;
  onSelectDate: (date: string | null) => void;
  onSelectTimeSlot: (slot: TimeSlot | null) => void;
  onCustomerValidityChange: (isValid: boolean) => void;
  onSubmitCustomer: (customer: Customer) => void;
  onConfirmBooking: () => void;
  onStepChange: (step: BookingStep) => void;
  onMobileAdvance: () => void;
}

export function BookingStepRenderer({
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
  showDateSelection,
  showTimeSelection,
  onSelectService,
  onSelectStaff,
  onSelectDate,
  onSelectTimeSlot,
  onCustomerValidityChange,
  onSubmitCustomer,
  onConfirmBooking,
  onStepChange,
  onMobileAdvance,
}: BookingStepRendererProps) {
  return (
    <>
      {currentStep === "service" && (
        <>
          <ServiceGrid
            categories={tenant.categories}
            services={activeServices}
            selectedService={selectedService}
            onSelectService={onSelectService}
            currency={tenant.currency}
            title={tenant.content?.labels?.servicesTitle}
            description={tenant.content?.labels?.servicesDescription}
          />
          <ServiceStepFooter
            selectedService={selectedService}
            onAdvance={onMobileAdvance}
          />
        </>
      )}
      {currentStep === "staff" && (
        <StaffSelector
          staffList={eligibleStaff}
          selectedStaff={selectedStaff}
          allowAnyStaff={allowAnyStaff}
          allowAnyStaffOption={allowAnyStaffOption}
          onSelectStaff={onSelectStaff}
          onContinue={() =>
            onStepChange(getNextBookingStep(tenant, "staff") || "review")
          }
          onBack={() => onStepChange(getFirstBookingStep(tenant))}
        />
      )}
      {currentStep === "datetime" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="space-y-1 text-right">
            <h2 className="text-xl sm:text-2xl font-bold text-[#f7f4ed]">
              انتخاب تاریخ و ساعت مراجعه
            </h2>
            <p className="text-xs sm:text-sm text-[#a09a8e]">
              روز و بازه زمانی دلخواه خود را جهت دریافت خدمت انتخاب نمایید.
            </p>
          </div>
          {showDateSelection && (
            <DateScroller
              days={availableDates}
              selectedDate={selectedDate}
              onSelectDate={onSelectDate}
            />
          )}
          {showTimeSelection && (
            <TimeSlotPicker
              slots={timeSlots}
              selectedSlot={selectedTimeSlot}
              onSelectSlot={onSelectTimeSlot}
            />
          )}
          {isAvailabilityLoading && (
            <p className="text-xs text-[#8e8779] text-center">
              در حال بررسی زمان‌های آزاد...
            </p>
          )}
          <BookingNavigation
            tenant={tenant}
            selectedDate={selectedDate}
            selectedTimeSlotId={selectedTimeSlot?.id || null}
            onStepChange={onStepChange}
          />
        </div>
      )}
      {currentStep === "customer" && (
        <CustomerForm
          initialData={customer}
          phoneValidation={tenant.booking.phoneValidation}
          onValidityChange={onCustomerValidityChange}
          onSubmitCustomer={onSubmitCustomer}
          onBack={() => onStepChange("datetime")}
        />
      )}
      {currentStep === "review" &&
        selectedService &&
        selectedDate &&
        selectedTimeSlot &&
        customer && (
          <BookingReview
            business={tenant}
            service={selectedService}
            staff={selectedStaff}
            allowAnyStaff={allowAnyStaff}
            date={selectedDate}
            timeSlot={selectedTimeSlot}
            customer={customer}
            isSubmitting={isSubmitting}
            onConfirmBooking={onConfirmBooking}
            onEditSection={onStepChange}
            onBack={() => onStepChange("customer")}
          />
        )}
    </>
  );
}
