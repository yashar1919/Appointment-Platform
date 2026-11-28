import { useEffect, useLayoutEffect } from "react";
import { getFirstBookingStep } from "@/src/features/booking/lib/bookingFlow";
import { BookingStep } from "@/src/features/booking/types";
import { BusinessConfig } from "@/src/types/domain";

interface UseBookingPageInitializationParams {
  tenantSlug: string | undefined;
  currentStep: BookingStep;
  loadTenant: (slug: string) => Promise<BusinessConfig | null>;
  startSession: (tenantSlug: string, initialStep?: BookingStep) => void;
}

export function useBookingPageInitialization({
  tenantSlug,
  currentStep,
  loadTenant,
  startSession,
}: UseBookingPageInitializationParams) {
  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  useEffect(() => {
    if (!tenantSlug) return;
    loadTenant(tenantSlug).then((tenant) => {
      if (tenant) startSession(tenantSlug, getFirstBookingStep(tenant));
    });
  }, [tenantSlug, loadTenant, startSession]);
}
