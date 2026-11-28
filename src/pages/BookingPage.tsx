import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTenantSlugFromHostname } from "@/src/lib/tenantResolver";
import { useTenantStore } from "@/src/features/tenant/store/useTenantStore";
import { useBookingStore } from "@/src/features/booking/store/useBookingStore";
import { BookingPageLayout } from "@/src/features/booking/components/BookingPageLayout";
import { BookingStepContent } from "@/src/features/booking/components/BookingStepContent";
import { useBookingPageInitialization } from "@/src/features/booking/hooks/useBookingPageInitialization";
import { useBookingPageMetadata } from "@/src/features/booking/hooks/useBookingPageMetadata";
import { useBookingPageFlow } from "@/src/features/booking/hooks/useBookingPageFlow";
import { useBookingSubmission } from "@/src/features/booking/hooks/useBookingSubmission";
import { getNextBookingStep } from "@/src/features/booking/lib/bookingFlow";
import { Customer, Service } from "@/src/types/domain";

interface BookingPageProps {
  tenantSlug?: string;
}

export function BookingPage({ tenantSlug: propSlug }: BookingPageProps) {
  const { tenantSlug: urlSlug } = useParams();
  // Subdomain routing support
  const tenantSlug = propSlug || urlSlug || getTenantSlugFromHostname();
  const navigate = useNavigate();
  const { currentTenant, isLoading, loadTenant } = useTenantStore();
  const {
    currentStep,
    selectedService,
    selectedStaff,
    allowAnyStaff,
    selectedDate,
    selectedTimeSlot,
    customer,
    isSubmitting,
    startSession,
    setStep,
    selectService,
    selectStaff,
    selectDate,
    selectTimeSlot,
    setCustomer,
    setSubmitting,
    setLastConfirmedAppointment,
  } = useBookingStore();
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isCustomerFormValid, setIsCustomerFormValid] = useState(false);

  useBookingPageInitialization({
    tenantSlug,
    currentStep,
    loadTenant,
    startSession,
  });
  useBookingPageMetadata(currentTenant);

  const {
    showDateSelection,
    showTimeSelection,
    activeServices,
    availableDates,
    timeSlots,
    isAvailabilityLoading,
    allowAnyStaffOption,
    requireStaff,
    eligibleStaff,
  } = useBookingPageFlow({
    tenant: currentTenant,
    currentStep,
    selectedService,
    selectedStaff,
    selectedDate,
    selectedTimeSlot,
    selectService,
    selectDate,
    selectTimeSlot,
    setStep,
  });

  const handleSelectService = (service: Service) => {
    selectService(service);
  };

  const handleConfirmBooking = useBookingSubmission({
    tenant: currentTenant,
    service: selectedService,
    staff: selectedStaff,
    allowAnyStaff,
    date: selectedDate,
    timeSlot: selectedTimeSlot,
    customer,
    navigate,
    setSubmitting,
    setLastConfirmedAppointment,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b0c0f] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-2 border-(--theme-primary) border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#a09a8e]">
            در حال بارگذاری اطلاعات کسب‌وکار...
          </p>
        </div>
      </div>
    );
  }

  if (!currentTenant) {
    return (
      <div className="min-h-screen bg-[#0b0c0f] text-[#f7f4ed] flex items-center justify-center p-4 text-right">
        <div className="max-w-md w-full p-6 rounded-2xl bg-[#14161c] border border-[#2d313b] text-center space-y-4">
          <h1 className="text-xl font-bold">کسب‌وکار مورد نظر یافت نشد</h1>
          <p className="text-sm text-[#a09a8e]">
            این لینک رزرو معتبر نیست یا دیگر در دسترس نیست.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="min-h-11 px-5 rounded-xl bg-(--theme-primary) text-[#0b0c0f] font-bold text-xs cursor-pointer"
          >
            بازگشت
          </button>
        </div>
      </div>
    );
  }

  const canAdvance =
    (currentStep === "service" && selectedService !== null) ||
    (currentStep === "staff" &&
      (selectedStaff !== null || (allowAnyStaffOption && allowAnyStaff))) ||
    (currentStep === "datetime" &&
      selectedDate !== null &&
      selectedTimeSlot !== null) ||
    (currentStep === "customer" && isCustomerFormValid);

  const handleMobileAdvance = () => {
    if (currentStep === "customer") {
      const customerForm = document.getElementById(
        "customer-details-form",
      ) as HTMLFormElement | null;
      customerForm?.requestSubmit();
      return;
    }
    const nextStep = getNextBookingStep(currentTenant, currentStep);
    if (nextStep) setStep(nextStep);
  };

  return (
    <BookingPageLayout
      tenant={currentTenant}
      currentStep={currentStep}
      service={selectedService}
      canAdvance={canAdvance}
      isHistoryModalOpen={isHistoryModalOpen}
      onOpenHistory={() => setIsHistoryModalOpen(true)}
      onCloseHistory={() => setIsHistoryModalOpen(false)}
      onExploreServices={() =>
        document
          .getElementById("booking-flow-container")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      onMobileAdvance={handleMobileAdvance}
    >
      <BookingStepContent
        tenant={currentTenant}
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
        onStepChange={setStep}
        onSelectService={handleSelectService}
        onSelectStaff={(staff, anyStaff) =>
          selectStaff(staff, anyStaff && allowAnyStaffOption)
        }
        onSelectDate={selectDate}
        onSelectTimeSlot={selectTimeSlot}
        onCustomerValidityChange={setIsCustomerFormValid}
        onSubmitCustomer={(data: Customer) => {
          setCustomer(data);
          setStep(getNextBookingStep(currentTenant, "customer") || "review");
        }}
        onConfirmBooking={handleConfirmBooking}
      />
    </BookingPageLayout>
  );
}
