import { describe, expect, it } from "vitest";
import { parseEnquiry } from "@/lib/enquiry";

function form(values: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
}

const valid = {
  name: "Asha",
  email: "Asha@Example.com ",
  inquiryType: "Event Collaboration",
  subject: "Tech fest",
  message: "We want a tech fest in March.",
};

describe("parseEnquiry", () => {
  it("accepts a valid enquiry and normalises email", () => {
    const r = parseEnquiry(form(valid));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.email).toBe("asha@example.com");
      expect(r.data.inquiryType).toBe("Event Collaboration");
      expect(r.data.subject).toBe("Tech fest");
    }
  });

  it.each(["", "not-an-email", "bad@"])("rejects invalid email %s", (email) => {
    const r = parseEnquiry(form({ ...valid, email }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors.email).toBeDefined();
  });

  it("rejects an inquiry type outside the configured options", () => {
    const r = parseEnquiry(form({ ...valid, inquiryType: "Not an option" }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fieldErrors.inquiryType).toBeDefined();
  });

  it("reports every missing field", () => {
    const r = parseEnquiry(form({}));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.fieldErrors).sort()).toEqual(["email", "inquiryType", "message", "name"]);
  });

  it("allows an empty optional subject", () => {
    expect(parseEnquiry(form({ ...valid, subject: "" })).ok).toBe(true);
  });
});
