export interface AppointmentApiResponse {
  id?: string;
  reference?: string;
  reference_code?: string;
  starts_at: string;
  service_id?: string;
  staff_id?: string | null;
  service_name?: string;
  service_price?: number | string | null;
  service_duration_minutes?: number | string | null;
  staff_name?: string | null;
  customer_name?: string | null;
  customer_phone?: string | null;
  customer_email?: string | null;
  customer_notes?: string | null;
  status?: string | null;
  created_at?: string;
}

export interface AppointmentCancelResponse {
  status?: string;
}
