import { useEffect } from "react";
import { BusinessConfig } from "@/src/types/domain";

export function useBookingPageMetadata(
  currentTenant: BusinessConfig | null,
): void {
  useEffect(() => {
    if (!currentTenant) return;
    document.documentElement.lang =
      currentTenant.localization?.locale || currentTenant.locale;
    document.documentElement.dir =
      currentTenant.localization?.direction || "rtl";
    document.title = currentTenant.name;
  }, [currentTenant]);
}
