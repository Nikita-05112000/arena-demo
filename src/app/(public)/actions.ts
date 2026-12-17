"use server";

import { headers } from "next/headers";
import { parseEnquiry, readEnquiry, type EnquiryState } from "@/lib/enquiry";
import { isEnquiryRateLimited } from "@/lib/enquiry-rate-limit";
import { getSupabase } from "@/lib/supabase";

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = readEnquiry(form);
  // Do not return a success-shaped response for a bot-filled honeypot.
  if (form.get("website")) {
    return { status: "error", message: "We couldn't submit your message. Please try again.", values };
  }

  const requestHeaders = await headers();
  const address = requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (isEnquiryRateLimited(address)) {
    return {
      status: "error",
      message: "Too many messages were submitted from this connection. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = parseEnquiry(form);
  if (!parsed.ok) {
    return { status: "error", message: "Please fix the fields below.", fieldErrors: parsed.fieldErrors, values };
  }

  const fallback = "We couldn't send your message right now. Please try again or contact us on WhatsApp.";
  const supabase = getSupabase();
  if (!supabase) return { status: "error", message: fallback, values };

  try {
    // Insert only: anonymous users cannot read enquiries back, so no .select() here.
    const { name, email, inquiryType, subject, message } = parsed.data;
    const { error } = await supabase.from("enquiries").insert({
      name,
      email,
      phone: null,
      inquiry_type: inquiryType,
      subject: subject || null,
      message,
    });
    if (error) {
      console.error("Enquiry insert failed:", error.message);
      return { status: "error", message: fallback, values };
    }
  } catch (error) {
    console.error("Enquiry submission request failed:", error instanceof Error ? error.message : "unknown error");
    return { status: "error", message: fallback, values };
  }
  return { status: "success", message: "Thanks! We'll get back to you soon." };
}
