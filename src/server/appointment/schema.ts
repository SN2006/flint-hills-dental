import { z } from "zod";
import {
  appointmentFields,
  isAppointmentPhone,
} from "../../data/appointment.ts";

const requiredText = (limit: number) => z.string().trim().min(1).max(limit);

export const appointmentSchema = z.strictObject({
  name: requiredText(appointmentFields.name.limit),
  phone: requiredText(appointmentFields.phone.limit).refine(isAppointmentPhone),
  email: requiredText(appointmentFields.email.limit).pipe(
    z.email({ pattern: z.regexes.html5Email }),
  ),
  message: requiredText(appointmentFields.message.limit),
});

export const recipientSchema = z.string().trim().pipe(z.email());
