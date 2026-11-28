import { Appointment } from "@/src/types/domain";

const CACHE_KEY = "local_appointments_cache";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCachedAppointment(value: unknown): value is Appointment {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.referenceCode === "string" &&
    typeof value.tenantSlug === "string"
  );
}

export const appointmentCacheAdapter = {
  read(): Appointment[] {
    try {
      const localData = localStorage.getItem(CACHE_KEY);
      if (!localData) return [];
      const parsedData: unknown = JSON.parse(localData);
      return Array.isArray(parsedData)
        ? parsedData.filter(isCachedAppointment)
        : [];
    } catch (error) {
      console.warn("Failed to read local cache", error);
      return [];
    }
  },

  write(appointments: Appointment[]): void {
    localStorage.setItem(CACHE_KEY, JSON.stringify(appointments));
  },

  append(appointment: Appointment): void {
    const appointments = appointmentCacheAdapter.read();
    appointments.push(appointment);
    appointmentCacheAdapter.write(appointments);
  },

  findByReference(
    tenantSlug: string,
    referenceCode: string,
  ): Appointment | null {
    return (
      appointmentCacheAdapter
        .read()
        .find(
          (appointment) =>
            appointment.referenceCode === referenceCode &&
            appointment.tenantSlug === tenantSlug,
        ) || null
    );
  },

  markCancelled(referenceCode: string): void {
    const appointments = appointmentCacheAdapter
      .read()
      .map((appointment) =>
        appointment.referenceCode === referenceCode
          ? { ...appointment, status: "cancelled" as const }
          : appointment,
      );
    appointmentCacheAdapter.write(appointments);
  },

  cleanup(): void {
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const appointments = appointmentCacheAdapter
      .read()
      .filter((appointment) => {
        const timestamp = new Date(appointment.createdAt).getTime();
        return Number.isFinite(timestamp) && timestamp > oneDayAgo;
      });
    appointmentCacheAdapter.write(appointments);
  },
};
