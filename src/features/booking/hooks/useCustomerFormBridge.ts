import { BookingStep } from "@/src/features/booking/types";
import { getNextBookingStep } from "@/src/features/booking/lib/bookingFlow";
import { BusinessConfig } from "@/src/types/domain";

interface UseCustomerFormBridgeParams {
  tenant: BusinessConfig;
  currentStep: BookingStep;
  onStepChange: (step: BookingStep) => void;
}

export function useCustomerFormBridge({
  tenant,
  currentStep,
  onStepChange,
}: UseCustomerFormBridgeParams) {
  const handleMobileAdvance = () => {
    if (currentStep === "customer") {
      const customerForm = document.getElementById(
        "customer-details-form",
      ) as HTMLFormElement | null;
      customerForm?.requestSubmit();
      return;
    }

    const nextStep = getNextBookingStep(tenant, currentStep);
    if (nextStep) onStepChange(nextStep);
  };

  return { handleMobileAdvance };
}
