const ONES = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight",
  "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
  "Sixteen", "Seventeen", "Eighteen", "Nineteen"
];

const TENS = [
  "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy",
  "Eighty", "Ninety"
];

export function toOrdinal(value) {
  const number = Number(value);
  const remainder = Math.abs(number) % 100;

  if (remainder >= 11 && remainder <= 13) {
    return `${number}th`;
  }

  switch (Math.abs(number) % 10) {
    case 1:
      return `${number}st`;
    case 2:
      return `${number}nd`;
    case 3:
      return `${number}rd`;
    default:
      return `${number}th`;
  }
}

export function numberToWord(value) {
  const number = Number(value);

  if (!Number.isInteger(number) || number < 0 || number > 99) {
    return String(value);
  }

  if (number < 20) {
    return ONES[number];
  }

  const tens = Math.floor(number / 10);
  const ones = number % 10;

  return ones ? `${TENS[tens]}-${ONES[ones].toLowerCase()}` : TENS[tens];
}

export function fillTemplate(text, age) {
  return String(text)
    .replaceAll("{age}", String(age))
    .replaceAll("{ageOrdinal}", toOrdinal(age))
    .replaceAll("{ageWord}", numberToWord(age));
}

/**
 * Formats an ISO birthday into something like "December 25 · 12:00 AM · Karachi".
 */
export function formatBirthday(isoDate, timezone) {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  let parts;

  try {
    parts = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone || undefined
    }).formatToParts(date);
  } catch {
    parts = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).formatToParts(date);
  }

  const get = (type) => parts.find((part) => part.type === type)?.value ?? "";
  const city = timezone ? timezone.split("/").pop().replaceAll("_", " ") : "";
  const time = `${get("hour")}:${get("minute")} ${get("dayPeriod")}`;
  const label = `${get("month")} ${get("day")} · ${time}`;

  return city ? `${label} · ${city}` : label;
}
