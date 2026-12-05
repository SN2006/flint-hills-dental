export const appointmentFields = {
  name: { label: "Your Name", limit: 120, type: "text" },
  phone: { label: "Phone number", limit: 40, type: "tel" },
  email: { label: "Email", limit: 254, type: "email" },
  message: { label: "Message", limit: 2000, type: "textarea" },
} as const;

export type AppointmentField = keyof typeof appointmentFields;
export type AppointmentRequest = Record<AppointmentField, string>;
export type AppointmentFieldError =
  "required" | "too_long" | "invalid_format" | "invalid_type";

export function isAppointmentField(key: unknown): key is AppointmentField {
  return typeof key === "string" && Object.hasOwn(appointmentFields, key);
}

export function isAppointmentPhone(value: string): boolean {
  if (value.length > appointmentFields.phone.limit) return false;
  const parts = /^\+?([\d().\p{Zs}-]+)(?:\s*(?:ext\.?|x|#)\s*\d+)?$/iu.exec(
    value,
  );
  return parts !== null && parts[1].replace(/\D/g, "").length >= 5;
}
