import { restaurant } from "../data/restaurant.ts";

export type Reservation = {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
  website: string;
  startedAt: number;
};
export type Errors = Partial<Record<keyof Reservation, string>>;

export function restaurantToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: restaurant.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) =>
    parts.find((value) => value.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function restaurantTime(now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: restaurant.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
}

export function validateReservation(
  input: unknown,
  today = restaurantToday(),
  timeNow = restaurantTime(),
): { data?: Reservation; errors: Errors } {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { errors: { name: "Please complete the reservation request." } };
  const value = input as Record<string, unknown>;
  const text = (key: string) =>
    typeof value[key] === "string" ? value[key].trim() : "";
  const data: Reservation = {
    name: text("name"),
    email: text("email"),
    date: text("date"),
    time: text("time"),
    guests: typeof value.guests === "number" ? value.guests : NaN,
    notes: text("notes"),
    website: text("website"),
    startedAt: typeof value.startedAt === "number" ? value.startedAt : 0,
  };
  const errors: Errors = {};
  if (
    data.name.length < 2 ||
    data.name.length > 100 ||
    /[\r\n]/.test(data.name)
  )
    errors.name = "Enter your full name (2-100 characters).";
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  const parsedDate = new Date(`${data.date}T12:00:00Z`);
  const validDate =
    /^\d{4}-\d{2}-\d{2}$/.test(data.date) &&
    Number.isFinite(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === data.date;
  const latest = new Date(`${today}T12:00:00Z`);
  latest.setUTCDate(latest.getUTCDate() + 90);
  if (
    !validDate ||
    data.date < today ||
    data.date > latest.toISOString().slice(0, 10)
  )
    errors.date = "Choose a date within the next 90 days.";
  else if (restaurant.closedWeekdays.includes(parsedDate.getUTCDay()))
    errors.date =
      "The restaurant is closed on Mondays. Please choose another day.";
  if (!restaurant.timeSlots.includes(data.time))
    errors.time = "Choose one of the listed service times.";
  else if (data.date === today && data.time <= timeNow)
    errors.time = "That time has already passed. Please choose a later time.";
  if (!Number.isInteger(data.guests) || data.guests < 1 || data.guests > 8)
    errors.guests = "Choose between 1 and 8 guests.";
  if (data.notes.length > 1000)
    errors.notes = "Keep your note under 1,000 characters.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

export function isAllowedOrigin(
  origin: string | null,
  host: string | null,
  configured?: string,
) {
  if (!origin) return true;
  try {
    const value = new URL(origin);
    if (!["http:", "https:"].includes(value.protocol)) return false;
    return configured
      ? value.origin === new URL(configured).origin
      : value.host === host;
  } catch {
    return false;
  }
}

export function createLimiter(limit = 8, interval = 60_000) {
  let count = 0;
  let resetAt = 0;
  return (now = Date.now()) => {
    if (now >= resetAt) {
      count = 0;
      resetAt = now + interval;
    }
    return ++count <= limit;
  };
}
