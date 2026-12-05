import type { APIRoute } from "astro";
import { getSecret } from "astro:env/server";
import { handleMockAppointment } from "./handler.ts";
import { acceptMockAppointment } from "./mock-sender.ts";

export const prerender = false;

export const ALL: APIRoute = ({ request }) =>
  handleMockAppointment(request, {
    origin: getSecret("APPOINTMENT_MOCK_ORIGIN"),
    recipient: getSecret("APPOINTMENT_MOCK_RECIPIENT"),
    sender: acceptMockAppointment,
  });
