import { describe, expect, it } from "vitest";
import { formatCountdown, tickInterval } from "@/lib/countdown";

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

describe("formatCountdown", () => {
  it.each([
    [2 * DAY + 4 * HOUR + 30 * MIN, "2d 4h"],
    [5 * HOUR + 20 * MIN + 59_000, "5h 20m"],
    [12 * MIN + 5_000, "12m 05s"],
    [999, "0m 00s"],
  ])("formats %i ms as %s", (ms, text) => {
    expect(formatCountdown(ms)).toBe(text);
  });

  it("returns null once the moment has passed", () => {
    expect(formatCountdown(0)).toBeNull();
    expect(formatCountdown(-5_000)).toBeNull();
  });
});

describe("tickInterval", () => {
  it("ticks every second in the last hour and every minute before", () => {
    expect(tickInterval(30 * MIN)).toBe(1000);
    expect(tickInterval(3 * HOUR)).toBe(60_000);
  });
});
