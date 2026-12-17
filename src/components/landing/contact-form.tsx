"use client";

import { ArrowRight, CheckCircle2, ChevronDown, LoaderCircle, Send } from "lucide-react";
import { useActionState, useState, type FormEvent } from "react";
import { submitEnquiry } from "@/app/(public)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { INQUIRY_TYPES, readEnquiry, type Enquiry, type EnquiryState } from "@/lib/enquiry";

const EMPTY_STATE: EnquiryState = { status: "idle" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type FieldErrors = Partial<Record<keyof Enquiry, string>>;

async function submitEnquirySafely(previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  try {
    return await submitEnquiry(previous, form);
  } catch {
    return {
      status: "error",
      message: "We couldn't reach the server. Your message is still here—please try again.",
      values: readEnquiry(form),
    };
  }
}

function validate(values: ReturnType<typeof readEnquiry>): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  else if (values.name.trim().length > 100) errors.name = "Name must be 100 characters or fewer.";
  if (!EMAIL_PATTERN.test(values.email.trim()) || values.email.trim().length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (!(INQUIRY_TYPES as readonly string[]).includes(values.inquiryType)) {
    errors.inquiryType = "Choose an inquiry type.";
  }
  if (values.subject.trim().length > 160) errors.subject = "Subject must be 160 characters or fewer.";
  if (values.message.trim().length < 10) errors.message = "Enter at least 10 characters.";
  else if (values.message.trim().length > 2000) errors.message = "Message must be 2000 characters or fewer.";
  return errors;
}

export function ContactForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquirySafely, EMPTY_STATE);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [dismissedServerErrors, setDismissedServerErrors] = useState<FieldErrors>({});
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const serverErrors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const errors = validate(readEnquiry(new FormData(form)));
    setClientErrors(errors);
    if (Object.keys(errors).length > 0) {
      event.preventDefault();
      const firstInvalid = Object.keys(errors)[0];
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setDismissedServerErrors({});
  }

  function fieldError(field: keyof Enquiry): string | undefined {
    return clientErrors[field] ?? (dismissedServerErrors[field] ? undefined : serverErrors[field]);
  }

  function onFieldChange(field: keyof Enquiry) {
    setClientErrors((current) => ({ ...current, [field]: undefined }));
    setDismissedServerErrors((current) => ({ ...current, [field]: true }));
  }

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-cyan/25 glass-surface p-8 text-center shadow-[0_24px_70px_rgb(0_0_0/0.18)] sm:p-10">
        <span className="grid size-14 place-items-center rounded-2xl bg-cyan/10 text-cyan">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-semibold">Message received</h3>
        <p className="mt-2 max-w-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={onSubmit}
      noValidate
      aria-busy={pending}
      className="relative mx-[22px] w-[calc(100%-44px)] overflow-hidden rounded-3xl border border-line glass-surface p-5 shadow-[0_24px_70px_rgb(0_0_0/0.2)]"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
      <div className="relative">
        <div className="mb-6 flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-lavender">
            <Send className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-xl font-semibold sm:text-2xl">Send us a message</h3>
            <p className="mt-1 text-sm text-muted">We’ll get back to you as soon as we can.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label htmlFor="contact-name" className="text-sm font-medium">Full Name <span aria-hidden="true" className="text-lavender">*</span></label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              defaultValue={values.name}
              required
              maxLength={100}
              aria-invalid={fieldError("name") ? true : undefined}
              aria-describedby={fieldError("name") ? "contact-name-error" : undefined}
              onChange={() => onFieldChange("name")}
              className="min-h-12 transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-cyan/40"
            />
            {fieldError("name") ? <p id="contact-name-error" className="text-sm text-lavender">{fieldError("name")}</p> : null}
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium">Email Address <span aria-hidden="true" className="text-lavender">*</span></label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              defaultValue={values.email}
              required
              maxLength={254}
              aria-invalid={fieldError("email") ? true : undefined}
              aria-describedby={fieldError("email") ? "contact-email-error" : undefined}
              onChange={() => onFieldChange("email")}
              className="min-h-12 transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-cyan/40"
            />
            {fieldError("email") ? <p id="contact-email-error" className="text-sm text-lavender">{fieldError("email")}</p> : null}
          </div>

          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="contact-inquiry-type" className="text-sm font-medium">Inquiry Type <span aria-hidden="true" className="text-lavender">*</span></label>
            <div className="relative">
              <select
                id="contact-inquiry-type"
                name="inquiryType"
                defaultValue={values.inquiryType || ""}
                required
                aria-invalid={fieldError("inquiryType") ? true : undefined}
                aria-describedby={fieldError("inquiryType") ? "contact-inquiry-type-error" : undefined}
                onPointerDown={() => setIsInquiryOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
                    setIsInquiryOpen(true);
                  } else if (event.key === "Escape") {
                    setIsInquiryOpen(false);
                  }
                }}
                onChange={() => {
                  setIsInquiryOpen(false);
                  onFieldChange("inquiryType");
                }}
                onBlur={() => setIsInquiryOpen(false)}
                className="min-h-12 w-full appearance-none rounded-xl border border-line bg-page px-4 pr-12 py-3 text-base text-fg transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-cyan/40"
              >
                <option value="" disabled>Select the closest match</option>
                {INQUIRY_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
              <ChevronDown
                className={`pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted transition-transform duration-200 ${isInquiryOpen ? "rotate-180" : "rotate-0"}`}
                aria-hidden="true"
              />
            </div>
            {fieldError("inquiryType") ? <p id="contact-inquiry-type-error" className="text-sm text-lavender">{fieldError("inquiryType")}</p> : null}
          </div>

          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="contact-subject" className="text-sm font-medium">Subject <span className="text-muted">(optional)</span></label>
            <Input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              defaultValue={values.subject}
              maxLength={160}
              aria-invalid={fieldError("subject") ? true : undefined}
              aria-describedby={fieldError("subject") ? "contact-subject-error" : undefined}
              onChange={() => onFieldChange("subject")}
              className="min-h-12 transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-cyan/40"
            />
            {fieldError("subject") ? <p id="contact-subject-error" className="text-sm text-lavender">{fieldError("subject")}</p> : null}
          </div>

          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="contact-message" className="text-sm font-medium">Message <span aria-hidden="true" className="text-lavender">*</span></label>
            <Textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell us a little about your idea, event, or question…"
              defaultValue={values.message}
              required
              minLength={10}
              maxLength={2000}
              aria-invalid={fieldError("message") ? true : undefined}
              aria-describedby={fieldError("message") ? "contact-message-error" : undefined}
              onChange={() => onFieldChange("message")}
              className="min-h-32 resize-y transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-cyan/40"
            />
            {fieldError("message") ? <p id="contact-message-error" className="text-sm text-lavender">{fieldError("message")}</p> : null}
          </div>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {state.status === "error" ? (
          <p role="alert" aria-live="assertive" className="mt-4 rounded-xl border border-lavender/30 bg-lavender/10 p-3 text-sm text-fg">
            {state.message}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">Fields marked <span className="text-lavender">*</span> are required.</p>
          <Button
            type="submit"
            disabled={pending}
            className="min-h-12 w-full px-6 transition-transform hover:-translate-y-0.5 motion-reduce:transform-none sm:w-auto"
          >
            {pending ? (
              <><LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Sending…</>
            ) : (
              <>Send message <ArrowRight className="size-4" aria-hidden="true" /></>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
