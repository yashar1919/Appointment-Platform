import { ReactNode } from "react";
import { AppointmentsHistoryModal } from "@/src/features/booking/components/AppointmentsHistoryModal";
import { MobileStickyBar } from "@/src/features/booking/components/MobileStickyBar";
import { BusinessHero } from "@/src/features/tenant/components/BusinessHero";
import { BusinessHeader } from "@/src/components/shared/BusinessHeader";
import { BusinessConfig } from "@/src/types/domain";
import { BookingStep } from "@/src/features/booking/types";
import { Service } from "@/src/types/domain";

interface BookingPageLayoutProps {
  tenant: BusinessConfig;
  currentStep: BookingStep;
  service: Service | null;
  canAdvance: boolean;
  isHistoryModalOpen: boolean;
  children: ReactNode;
  onOpenHistory: () => void;
  onCloseHistory: () => void;
  onExploreServices: () => void;
  onMobileAdvance: () => void;
}

export function BookingPageLayout({
  tenant,
  currentStep,
  service,
  canAdvance,
  isHistoryModalOpen,
  children,
  onOpenHistory,
  onCloseHistory,
  onExploreServices,
  onMobileAdvance,
}: BookingPageLayoutProps) {
  return (
    <div
      data-theme={tenant.theme.palette ?? "gold"}
      className="min-h-screen bg-[#0b0c0f] text-[#f7f4ed] pb-24 sm:pb-16 selection:bg-(--theme-primary)/25"
    >
      <BusinessHeader business={tenant} onViewAppointments={onOpenHistory} />
      {currentStep === "service" && (
        <BusinessHero business={tenant} onExploreServices={onExploreServices} />
      )}
      {children}
      <MobileStickyBar
        currentStep={currentStep}
        service={service}
        canContinue={canAdvance}
        onContinue={onMobileAdvance}
        currency={tenant.currency}
      />
      <AppointmentsHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={onCloseHistory}
        tenantSlug={tenant.slug}
      />
    </div>
  );
}
