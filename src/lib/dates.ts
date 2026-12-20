// Replaces dayjs with the browser's built-in Intl APIs.

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const relativeFormat = new Intl.RelativeTimeFormat("en-US");

/** e.g. "Dec 19, 2026" */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}

/** e.g. "Dec 19, 2026 3:04 PM" */
export function formatDateTime(iso: string) {
  const date = new Date(iso);
  return `${dateFormat.format(date)} ${timeFormat.format(date)}`;
}

/** e.g. "3 days ago". Thresholds roughly follow dayjs's fromNow(). */
export function timeAgo(iso: string) {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  const abs = Math.abs(seconds);
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const days = hours / 24;

  if (abs < 45) return relativeFormat.format(Math.round(seconds), "second");
  if (abs < 45 * 60) return relativeFormat.format(Math.round(minutes), "minute");
  if (abs < 22 * 3600) return relativeFormat.format(Math.round(hours), "hour");
  if (abs < 26 * 86400) return relativeFormat.format(Math.round(days), "day");
  if (abs < 320 * 86400) return relativeFormat.format(Math.round(days / 30.4), "month");
  return relativeFormat.format(Math.round(days / 365), "year");
}
