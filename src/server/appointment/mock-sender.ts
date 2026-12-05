import type { AppointmentRequest } from "../../data/appointment.ts";

export type AppointmentSender = (
  request: AppointmentRequest,
  recipient: string,
) => Promise<void>;

// Resolving simulates acceptance. Submitted values are confined to the request.
export const acceptMockAppointment: AppointmentSender = async () => {};
