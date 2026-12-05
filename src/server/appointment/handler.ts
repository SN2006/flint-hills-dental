import {
  isAppointmentField,
  type AppointmentField,
  type AppointmentFieldError,
} from "../../data/appointment.ts";
import type { AppointmentSender } from "./mock-sender.ts";
import { appointmentSchema, recipientSchema } from "./schema.ts";

const bodyLimit = 16 * 1024;
const bodyTimeout = 10_000;

interface MockOptions {
  origin: string | undefined;
  recipient: string | undefined;
  sender: AppointmentSender;
}

function json(
  body: object,
  status: number,
  extraHeaders?: Record<string, string>,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

async function readJsonBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return { error: "invalid_json" } as const;

  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    void reader.cancel().catch(() => undefined);
  }, bodyTimeout);
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let length = 0;
    let body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (timedOut) return { error: "temporarily_unavailable" } as const;
      if (done) break;
      length += value.byteLength;
      if (length > bodyLimit) {
        void reader.cancel().catch(() => undefined);
        return { error: "payload_too_large" } as const;
      }
      body += decoder.decode(value, { stream: true });
    }

    const data: unknown = JSON.parse(body + decoder.decode());
    return { data } as const;
  } catch {
    return {
      error: timedOut ? "temporarily_unavailable" : "invalid_json",
    } as const;
  } finally {
    clearTimeout(timeout);
    reader.releaseLock();
  }
}

export async function handleMockAppointment(
  request: Request,
  options: MockOptions,
) {
  if (request.method !== "POST") {
    return json({ code: "method_not_allowed" }, 405, { Allow: "POST" });
  }
  if (!options.origin) return json({ code: "temporarily_unavailable" }, 503);
  if (
    request.headers.get("origin") !== options.origin ||
    new URL(request.url).origin !== options.origin
  ) {
    return json({ code: "origin_not_allowed" }, 403);
  }
  const mediaType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  const encoding = request.headers.get("content-encoding");
  if (
    mediaType !== "application/json" ||
    (encoding && encoding.toLowerCase() !== "identity")
  ) {
    return json({ code: "unsupported_media_type" }, 415);
  }
  if (Number(request.headers.get("content-length")) > bodyLimit) {
    return json({ code: "payload_too_large" }, 413);
  }

  const recipient = recipientSchema.safeParse(options.recipient);
  if (!recipient.success) return json({ code: "temporarily_unavailable" }, 503);

  const body = await readJsonBody(request);
  if (body.error) {
    const statuses = {
      invalid_json: 400,
      payload_too_large: 413,
      temporarily_unavailable: 503,
    } as const;
    return json({ code: body.error }, statuses[body.error]);
  }

  const validated = appointmentSchema.safeParse(body.data);
  if (!validated.success) {
    const errors: Partial<Record<AppointmentField, AppointmentFieldError>> = {};
    for (const issue of validated.error.issues) {
      const field = issue.path[0];
      if (!isAppointmentField(field) || errors[field]) continue;
      if (issue.code === "too_small") errors[field] = "required";
      else if (issue.code === "too_big") errors[field] = "too_long";
      else if (issue.code === "invalid_type") {
        errors[field] =
          typeof body.data === "object" &&
          body.data !== null &&
          !Object.hasOwn(body.data, field)
            ? "required"
            : "invalid_type";
      } else errors[field] = "invalid_format";
    }
    return json({ code: "validation_failed", fields: errors }, 422);
  }

  try {
    await options.sender(validated.data, recipient.data);
    return json({ status: "accepted", mode: "mock" }, 200);
  } catch {
    return json({ code: "temporarily_unavailable" }, 503);
  }
}
