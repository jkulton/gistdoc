import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDate, formatDateTime, timeAgo } from "./dates";

// Times are UTC; vite.config.ts pins the test time zone to UTC.
describe("formatDate / formatDateTime", () => {
  it("formats dates like the old dayjs output", () => {
    expect(formatDate("2026-12-19T15:04:00Z")).toBe("Dec 19, 2026");
    expect(formatDateTime("2026-12-19T15:04:00Z")).toBe("Dec 19, 2026 3:04 PM");
  });
});

describe("timeAgo", () => {
  const now = new Date("2026-12-19T12:00:00Z");
  const ago = (seconds: number) =>
    timeAgo(new Date(now.getTime() - seconds * 1000).toISOString());

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [10, "10 seconds ago"],
    [5 * 60, "5 minutes ago"],
    [3 * 3600, "3 hours ago"],
    [3 * 86400, "3 days ago"],
    [60 * 86400, "2 months ago"],
    [2 * 365 * 86400, "2 years ago"],
  ])("%i seconds ago reads as %s", (seconds, expected) => {
    expect(ago(seconds)).toBe(expected);
  });

  it("rolls over to the next unit at dayjs-like thresholds", () => {
    expect(ago(50)).toBe("1 minute ago");
    expect(ago(23 * 3600)).toBe("1 day ago");
  });
});
