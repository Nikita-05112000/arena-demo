import { describe, expect, it } from "vitest";
import { formatEventDate, isClosingSoon } from "@/lib/landing-data";

describe("isClosingSoon", () => {
  const now = Date.parse("2026-12-20T10:00:00Z");
  it("is true within 24 hours of closing", () => {
    expect(isClosingSoon("2026-12-20T20:00:00Z", now)).toBe(true);
  });
  it("is false when more than 24 hours remain or already closed", () => {
    expect(isClosingSoon("2026-12-22T10:00:00Z", now)).toBe(false);
    expect(isClosingSoon("2026-12-20T09:00:00Z", now)).toBe(false);
  });
});

describe("formatEventDate", () => {
  it("shows the time in IST", () => {
    expect(formatEventDate("2026-12-20T12:30:00Z")).toMatch(/6:00\s?pm/i);
  });
});

import { gameFromText, isRegistrationClosed, placesLabel } from "@/lib/landing-data";

describe("placesLabel", () => {
  it.each([
    [null, "seat", "Open entry"],
    [0, "team", "Full"],
    [1, "seat", "1 seat left"],
    [48, "seat", "48 seats left"],
    [23, "team", "23 team slots left"],
  ] as const)("%s %s → %s", (n, unit, text) => {
    expect(placesLabel(n, unit)).toBe(text);
  });
});

describe("isRegistrationClosed", () => {
  const now = Date.parse("2026-12-14T12:00:00Z");
  it("is open before the deadline and closed from it on", () => {
    expect(isRegistrationClosed("2026-12-14T12:00:01Z", now)).toBe(false);
    expect(isRegistrationClosed("2026-12-14T12:00:00Z", now)).toBe(true);
    expect(isRegistrationClosed("2026-12-13T12:00:00Z", now)).toBe(true);
  });
});

describe("gameFromText", () => {
  it("recognises the games from event titles", () => {
    expect(gameFromText("Free Fire Solo")).toBe("free_fire");
    expect(gameFromText("BGMI Squad Scrims")).toBe("bgmi");
    expect(gameFromText("bgmi2.0")).toBe("bgmi");
    expect(gameFromText("Valorant 5v5 Cup")).toBe("valorant");
    expect(gameFromText("COD Mobile Night")).toBe("cod");
    expect(gameFromText("Codefest Hackathon")).toBe("other");
  });
});
