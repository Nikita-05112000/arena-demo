import { describe, expect, it } from "vitest";
import { isEnquiryRateLimited } from "@/lib/enquiry-rate-limit";

describe("enquiry rate limit", () => {
  const identifier = `test-${Math.random()}`;

  it("allows five submissions, then blocks until the window expires", () => {
    const start = 1_000_000;
    for (let attempt = 0; attempt < 5; attempt++) {
      expect(isEnquiryRateLimited(identifier, start + attempt)).toBe(false);
    }
    expect(isEnquiryRateLimited(identifier, start + 10)).toBe(true);
    expect(isEnquiryRateLimited(identifier, start + 10 * 60 * 1000 + 1)).toBe(false);
  });
});
