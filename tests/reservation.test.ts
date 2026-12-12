import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createLimiter,
  isAllowedOrigin,
  restaurantToday,
  validateReservation,
} from "../lib/reservation.ts";

const today = "2026-12-12";
const valid = {
  name: "A Test Guest",
  email: "guest@example.com",
  date: "2026-12-13",
  time: "19:00",
  guests: 2,
  notes: "A birthday dinner.",
  website: "",
  startedAt: 100,
};

test("accepts a valid table request and trims whitespace", () => {
  const result = validateReservation(
    { ...valid, name: "  A Test Guest  " },
    today,
  );
  assert.equal(result.data?.name, "A Test Guest");
  assert.deepEqual(result.errors, {});
});
test("rejects missing fields and malformed email", () => {
  for (const input of [
    null,
    [],
    {},
    { ...valid, email: "wrong" },
    { ...valid, name: "a" },
    { ...valid, name: "A\nGuest" },
  ])
    assert.equal(validateReservation(input, today).data, undefined);
});
test("rejects past dates, impossible dates, closed days, and dates beyond 90 days", () => {
  for (const date of [
    "2026-12-11",
    "2026-02-30",
    "2026-12-14",
    "2027-12-01",
    "12/13/2026",
  ])
    assert.ok(validateReservation({ ...valid, date }, today).errors.date, date);
});
test("rejects unsupported time slots and invalid party sizes", () => {
  assert.ok(
    validateReservation({ ...valid, time: "03:00" }, today).errors.time,
  );
  for (const guests of [0, 9, 1.5, "2", NaN])
    assert.ok(validateReservation({ ...valid, guests }, today).errors.guests);
});
test("bounds notes and preserves input for the server's spam checks", () => {
  assert.ok(
    validateReservation({ ...valid, notes: "x".repeat(1001) }, today).errors
      .notes,
  );
  assert.equal(
    validateReservation({ ...valid, website: "spam" }, today).data?.website,
    "spam",
  );
});
test("uses the configured restaurant timezone for the current date", () => {
  assert.equal(restaurantToday(new Date("2026-12-12T23:30:00Z")), "2026-12-13");
});
test("rejects same-day service times that have already passed", () => {
  assert.ok(
    validateReservation(
      { ...valid, date: today, time: "19:00" },
      today,
      "19:30",
    ).errors.time,
  );
  assert.ok(
    validateReservation(
      { ...valid, date: today, time: "19:30" },
      today,
      "19:30",
    ).errors.time,
  );
  assert.ok(
    validateReservation(
      { ...valid, date: today, time: "20:00" },
      today,
      "19:30",
    ).data,
  );
});
test("allows matching origins and rejects foreign, null and malformed origins", () => {
  assert.equal(
    isAllowedOrigin("http://203.0.113.10:4081", "203.0.113.10:4081"),
    true,
  );
  assert.equal(
    isAllowedOrigin(
      "https://restaurant.example",
      "internal:3000",
      "https://restaurant.example",
    ),
    true,
  );
  assert.equal(
    isAllowedOrigin("https://foreign.example", "restaurant.example"),
    false,
  );
  assert.equal(isAllowedOrigin("null", "localhost:3002"), false);
});
test("request limiter resets without growing memory", () => {
  const allow = createLimiter(2, 1000);
  assert.equal(allow(10), true);
  assert.equal(allow(11), true);
  assert.equal(allow(12), false);
  assert.equal(allow(1010), true);
});
