import {
  Appointment,
  AppointmentStatus,
  BusinessConfig,
  Customer,
  Service,
  Staff,
} from "@/src/types/domain";
import { formatFullJalaliDate } from "@/src/lib/formatting/dateTime";
import { AppointmentApiResponse } from "./appointmentApi";
import { CreateAppointmentInput } from "./appointmentService";

export interface NormalizedAppointmentDate {
  date: string;
  time: string;
}

export function normalizeAppointmentDate(
  startsAt: string,
): NormalizedAppointmentDate {
  const dateObject = new Date(startsAt);
  return {
    date: dateObject.toISOString().split("T")[0],
    time: dateObject.toTimeString().slice(0, 5),
  };
}

function toNumber(value: number | string | null | undefined, fallback: number) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : fallback;
}

function normalizeStatus(status: string | null | undefined): AppointmentStatus {
  const normalizedStatus = status?.toLowerCase();
  if (
    normalizedStatus === "cancelled" ||
    normalizedStatus === "completed" ||
    normalizedStatus === "pending" ||
    normalizedStatus === "confirmed"
  ) {
    return normalizedStatus;
  }
  return "confirmed";
}

function createFallbackService(
  name: string,
  price: number,
  durationMinutes: number,
): Service {
  return {
    id: "unknown-service",
    categoryId: "",
    name,
    description: "",
    durationMinutes,
    price,
    image: "",
  };
}

function createLookupStaff(name: string): Staff {
  return {
    id: "unknown-staff",
    name,
    role: "",
    avatar: "",
    bio: "",
  };
}

function mapCustomer(
  response: AppointmentApiResponse,
  input: CreateAppointmentInput | undefined,
): Customer {
  return (
    input?.customer || {
      fullName: response.customer_name || "",
      phone: response.customer_phone || "",
      email: response.customer_email || undefined,
      notes: response.customer_notes || undefined,
    }
  );
}

export function mapBackendAppointment(
  response: AppointmentApiResponse,
  tenant: BusinessConfig,
  input?: CreateAppointmentInput,
): Appointment {
  const serviceId = input?.serviceId || response.service_id;
  const service =
    tenant.services.find((candidate) => candidate.id === serviceId) ||
    createFallbackService(
      response.service_name || "Unknown",
      toNumber(response.service_price, 0),
      toNumber(response.service_duration_minutes, 0),
    );

  const staffId = input?.staffId || response.staff_id || undefined;
  const staff = staffId
    ? tenant.staff.find((candidate) => candidate.id === staffId)
    : undefined;
  const normalizedDate = normalizeAppointmentDate(response.starts_at);

  return {
    id: response.id || response.reference || "",
    referenceCode: response.reference_code || response.reference || "",
    tenantSlug: input?.tenantSlug || tenant.slug,
    businessName: tenant.name || "Business",
    businessPhone: tenant.phone || "",
    businessAddress: tenant.address || "",
    service,
    staff,
    date: normalizedDate.date,
    dateFormatted: formatFullJalaliDate(normalizedDate.date),
    timeSlot: normalizedDate.time,
    customer: mapCustomer(response, input),
    createdAt: response.created_at || new Date().toISOString(),
    status: normalizeStatus(response.status),
    totalPrice: toNumber(response.service_price, service.price),
    currency: tenant.currency || "IRR",
  };
}

export function mapLookupAppointment(
  response: AppointmentApiResponse,
  tenant: BusinessConfig,
  phone: string,
): Appointment {
  const normalizedDate = normalizeAppointmentDate(response.starts_at);
  const price = toNumber(response.service_price, 0);
  const service = createFallbackService(
    response.service_name || "خدمت نامشخص",
    price,
    toNumber(response.service_duration_minutes, 0),
  );

  return {
    id: response.id || response.reference || "",
    referenceCode: response.reference_code || response.reference || "",
    tenantSlug: tenant.slug,
    businessName: tenant.name || "Business",
    businessPhone: tenant.phone || "",
    businessAddress: tenant.address || "",
    service,
    staff: response.staff_name
      ? createLookupStaff(response.staff_name)
      : undefined,
    date: normalizedDate.date,
    dateFormatted: formatFullJalaliDate(normalizedDate.date),
    timeSlot: normalizedDate.time,
    customer: {
      fullName: response.customer_name || "مشتری",
      phone: response.customer_phone || phone,
    },
    createdAt: new Date().toISOString(),
    status: normalizeStatus(response.status),
    totalPrice: price,
    currency: tenant.currency || "IRR",
  };
}
