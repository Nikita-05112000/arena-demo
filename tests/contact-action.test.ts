import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-real-ip": `contact-test-${Math.random()}` })),
}));

import { submitEnquiry } from "@/app/(public)/actions";

const formValues = {
  name: "Asha Rao",
  email: "asha@example.com",
  inquiryType: "Event Collaboration",
  subject: "College tech fest",
  message: "We would like to collaborate on our college tech fest.",
};

function makeForm(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("submitEnquiry", () => {
  it("submits valid enquiries through the existing Supabase table", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contact-test.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key");
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await submitEnquiry({ status: "idle" }, makeForm(formValues));

    expect(result.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("/rest/v1/enquiries");
  });

  it("returns an error and preserves the message when Supabase fails", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contact-test.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ message: "database unavailable" }), {
        status: 503,
        headers: { "content-type": "application/json" },
      })),
    );

    const result = await submitEnquiry({ status: "idle" }, makeForm(formValues));

    expect(result.status).toBe("error");
    expect(result.message).toContain("couldn't send");
    expect(result.values?.message).toBe(formValues.message);
  });

  it("returns a recoverable error when the network request fails", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contact-test.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(new Error("network unavailable")));

    const result = await submitEnquiry({ status: "idle" }, makeForm(formValues));

    expect(result.status).toBe("error");
    expect(result.values?.email).toBe(formValues.email);
  });

  it("does not submit invalid input or honeypot entries", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://contact-test.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key");
    const fetchMock = vi.fn(async () => new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const invalid = await submitEnquiry({ status: "idle" }, makeForm({ ...formValues, email: "invalid" }));
    const spamForm = makeForm({ ...formValues, website: "spam" });
    const spam = await submitEnquiry({ status: "idle" }, spamForm);

    expect(invalid.status).toBe("error");
    expect(invalid.fieldErrors?.email).toBeDefined();
    expect(spam.status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
