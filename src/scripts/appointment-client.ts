import {
  appointmentFields,
  isAppointmentField,
  isAppointmentPhone,
  type AppointmentField,
  type AppointmentFieldError,
  type AppointmentRequest,
} from "../data/appointment";

type Control = HTMLInputElement | HTMLTextAreaElement;
const messages = {
  required: "This field is required.",
  invalid_type: "Enter a text value.",
  invalid_format: "Check the format of this field.",
} as const;

function getError(
  field: AppointmentField,
  input: Control,
): AppointmentFieldError | undefined {
  const text = input.value.trim();
  if (!text) return "required";
  if (text.length > appointmentFields[field].limit) return "too_long";
  if (
    input.validity.typeMismatch ||
    (field === "phone" && !isAppointmentPhone(text))
  ) {
    return "invalid_format";
  }
}

function isFieldError(value: unknown): value is AppointmentFieldError {
  return (
    value === "too_long" ||
    (typeof value === "string" && Object.hasOwn(messages, value))
  );
}

function enableMockForm(form: HTMLFormElement) {
  const fieldset = form.querySelector<HTMLFieldSetElement>("fieldset");
  const submit = form.querySelector<HTMLButtonElement>("button[type=submit]");
  const feedback = form.parentElement?.querySelector<HTMLElement>(
    "[data-appointment-feedback]",
  );
  const controls = [
    ...form.querySelectorAll<Control>("input[name], textarea[name]"),
  ].flatMap((input) => {
    const field = input.name;
    if (!isAppointmentField(field)) return [];
    const error = form.querySelector<HTMLElement>(
      `[data-appointment-error="${field}"]`,
    );
    return error ? [{ input, field, error }] : [];
  });
  if (
    !fieldset ||
    !submit ||
    !feedback ||
    controls.length !== Object.keys(appointmentFields).length
  )
    return;

  let pending = false;

  function showFieldError(
    control: (typeof controls)[number],
    code?: AppointmentFieldError,
  ) {
    if (code) control.input.setAttribute("aria-invalid", "true");
    else control.input.removeAttribute("aria-invalid");
    control.error.hidden = !code;
    control.error.textContent =
      code === "too_long"
        ? `Use ${appointmentFields[control.field].limit} characters or fewer.`
        : code
          ? messages[code]
          : "";
  }

  for (const control of controls) {
    control.input.addEventListener("input", () => {
      if (control.input.hasAttribute("aria-invalid")) {
        showFieldError(control, getError(control.field, control.input));
      }
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (pending) return;

    feedback.textContent = "";
    delete feedback.dataset.status;
    let firstInvalid: Control | undefined;
    const payload: Partial<AppointmentRequest> = {};
    for (const control of controls) {
      const code = getError(control.field, control.input);
      showFieldError(control, code);
      if (code) firstInvalid ??= control.input;
      payload[control.field] = control.input.value.trim();
    }

    if (firstInvalid) {
      feedback.dataset.status = "error";
      feedback.textContent = "Check the marked fields and try again.";
      firstInvalid.focus();
      return;
    }

    pending = true;
    submit.disabled = true;
    fieldset.disabled = true;
    form.setAttribute("aria-busy", "true");
    submit.textContent = "Submitting…";
    feedback.dataset.status = "pending";
    feedback.textContent = "Submitting the mock appointment request.";

    let focusTarget: HTMLElement = feedback;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "same-origin",
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();

      if (
        response.status === 200 &&
        result?.status === "accepted" &&
        result.mode === "mock"
      ) {
        form.reset();
        feedback.dataset.status = "success";
        feedback.textContent = "Mock request accepted. No email was sent.";
      } else if (
        response.status === 422 &&
        result?.code === "validation_failed"
      ) {
        let serverInvalid: Control | undefined;
        for (const control of controls) {
          const code = result.fields?.[control.field];
          if (!isFieldError(code)) continue;
          showFieldError(control, code);
          serverInvalid ??= control.input;
        }
        feedback.dataset.status = "error";
        feedback.textContent =
          "The mock request failed validation. Check your entries and try again.";
        focusTarget = serverInvalid ?? feedback;
      } else {
        throw new Error("Unconfirmed mock request");
      }
    } catch {
      feedback.dataset.status = "error";
      feedback.textContent =
        "We couldn’t confirm the mock request. Your entries are still here. Try again when ready.";
    } finally {
      pending = false;
      submit.disabled = false;
      fieldset.disabled = false;
      form.removeAttribute("aria-busy");
      submit.textContent = "Submit";
      focusTarget.focus();
    }
  });

  fieldset.disabled = false;
  submit.disabled = false;
}

document
  .querySelectorAll<HTMLFormElement>("form[data-appointment-form]")
  .forEach(enableMockForm);
