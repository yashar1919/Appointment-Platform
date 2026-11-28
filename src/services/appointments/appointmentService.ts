import { Appointment, Customer } from "@/src/types/domain";
import { fetchApi } from "../api/httpClient";
import type { TenantRepository } from "@/src/services/tenant/tenantRepository";
import {
  AppointmentApiResponse,
  AppointmentCancelResponse,
} from "./appointmentApi";
import { appointmentCacheAdapter } from "./appointmentCacheAdapter";
import {
  mapBackendAppointment,
  mapLookupAppointment,
} from "./appointmentMapper";

export interface CreateAppointmentInput {
  tenantSlug: string;
  serviceId: string;
  staffId?: string;
  locationId?: string;
  date: string;
  time: string;
  customer: Customer;
}

export interface AppointmentRepository {
  create(input: CreateAppointmentInput): Promise<Appointment>;
  getById(
    tenantSlug: string,
    appointmentId: string,
  ): Promise<Appointment | null>;
  list(tenantSlug: string): Promise<Appointment[]>;
  lookup(
    tenantSlug: string,
    referenceCode: string,
    phone: string,
  ): Promise<Appointment | null>;
  cancel(tenantSlug: string, appointment: Appointment): Promise<boolean>;
}

appointmentCacheAdapter.cleanup();

export class HttpAppointmentRepository implements AppointmentRepository {
  constructor(private readonly tenantRepository: TenantRepository) {}

  async create(input: CreateAppointmentInput): Promise<Appointment> {
    const tenantData = await this.tenantRepository.getTenant(input.tenantSlug);
    if (!tenantData) throw new Error("Tenant not found");

    const cleanStartsAt = new Date(
      `${input.date}T${input.time}:00`,
    ).toISOString();

    const payload = {
      service_id: input.serviceId,
      staff_id: input.staffId || null,
      location_id: input.locationId || tenantData.locations[0]?.id || null,
      starts_at: cleanStartsAt,
      customer_name: input.customer.fullName,
      customer_phone: input.customer.phone,
      customer_email: input.customer.email || "",
    };

    const responseData = await fetchApi<AppointmentApiResponse>(
      `/${input.tenantSlug}/appointments`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );

    const mappedAppointment = mapBackendAppointment(
      responseData,
      tenantData,
      input,
    );
    appointmentCacheAdapter.append(mappedAppointment);

    return mappedAppointment;
  }

  async getById(
    tenantSlug: string,
    appointmentId: string,
  ): Promise<Appointment | null> {
    if (appointmentId.startsWith("APT-")) {
      const cachedAppointment = appointmentCacheAdapter.findByReference(
        tenantSlug,
        appointmentId,
      );
      if (cachedAppointment) return cachedAppointment;
    }

    const appointments = await this.list(tenantSlug);
    return (
      appointments.find(
        (appointment) =>
          appointment.id === appointmentId ||
          appointment.referenceCode === appointmentId,
      ) || null
    );
  }

  async list(tenantSlug: string): Promise<Appointment[]> {
    return appointmentCacheAdapter
      .read()
      .filter((appointment) => appointment.tenantSlug === tenantSlug);
  }

  async lookup(
    tenantSlug: string,
    referenceCode: string,
    phone: string,
  ): Promise<Appointment | null> {
    try {
      const responseData = await fetchApi<AppointmentApiResponse>(
        `/${tenantSlug}/appointments/lookup`,
        {
          method: "POST",
          body: JSON.stringify({
            reference_code: referenceCode,
            customer_phone: phone,
          }),
        },
      );

      const tenantData = await this.tenantRepository.getTenant(tenantSlug);
      if (!tenantData) return null;

      return mapLookupAppointment(responseData, tenantData, phone);
    } catch (error: unknown) {
      console.error("Lookup failed:", error);
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("404") || message.includes("NOT_FOUND")) {
        return null;
      }
      throw error;
    }
  }

  async cancel(tenantSlug: string, appointment: Appointment): Promise<boolean> {
    try {
      await fetchApi<AppointmentCancelResponse>(
        `/${tenantSlug}/appointments/cancel`,
        {
          method: "POST",
          body: JSON.stringify({
            reference_code: appointment.referenceCode,
            customer_phone: appointment.customer.phone,
          }),
        },
      );

      appointmentCacheAdapter.markCancelled(appointment.referenceCode);
      return true;
    } catch (error: unknown) {
      console.error("Failed to cancel appointment", error);
      throw error;
    }
  }
}
