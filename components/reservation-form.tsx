"use client";

import { useRef, useState } from "react";
import { Check, LoaderCircle, CalendarDays } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { validateReservation, type Errors } from "@/lib/reservation";

export function ReservationForm({ today }: { today: string }) {
  const startedAt = useRef(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const dateMax = new Date(`${today}T12:00:00Z`);
  dateMax.setUTCDate(dateMax.getUTCDate() + 90);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const payload = {
      ...fields,
      guests: Number(fields.guests),
      startedAt: startedAt.current,
    };
    const result = validateReservation(payload, today);
    setErrors(result.errors);
    if (!result.data) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(result.errors)[0]}"]`)
        ?.focus();
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) {
        setErrors(body.errors || {});
        throw new Error(body.error || "Unable to send your request.");
      }
      setStatus("success");
      setMessage(body.message);
      form.reset();
      startedAt.current = Date.now();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Please check your connection and try again.",
      );
    }
  }

  return (
    <form
      className="reservation-form"
      onSubmit={submit}
      onFocus={() => {
        if (!startedAt.current) startedAt.current = Date.now();
      }}
      noValidate
      aria-label="Table request"
    >
      <div className="form-row three">
        <label htmlFor="date">
          Preferred date
          <input
            id="date"
            name="date"
            type="date"
            min={today}
            max={dateMax.toISOString().slice(0, 10)}
            required
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <span className="field-error" id="date-error">
              {errors.date}
            </span>
          )}
        </label>
        <label htmlFor="time">
          Preferred time
          <select
            id="time"
            name="time"
            required
            defaultValue=""
            aria-invalid={!!errors.time}
            aria-describedby={errors.time ? "time-error" : undefined}
          >
            <option value="" disabled>
              Select a time
            </option>
            {restaurant.timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && (
            <span className="field-error" id="time-error">
              {errors.time}
            </span>
          )}
        </label>
        <label htmlFor="guests">
          Your party
          <select
            id="guests"
            name="guests"
            defaultValue="2"
            aria-invalid={!!errors.guests}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          >
            {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <span className="field-error" id="guests-error">
              {errors.guests}
            </span>
          )}
        </label>
      </div>
      <div className="form-row">
        <label htmlFor="name">
          Your name
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            minLength={2}
            maxLength={100}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <span className="field-error" id="name-error">
              {errors.name}
            </span>
          )}
        </label>
        <label htmlFor="email">
          Email address
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span className="field-error" id="email-error">
              {errors.email}
            </span>
          )}
        </label>
      </div>
      <label htmlFor="notes">
        Anything we should know? <span className="optional">Optional</span>
        <textarea
          id="notes"
          name="notes"
          placeholder="A special occasion, a seating preference..."
          rows={3}
          maxLength={1000}
          aria-invalid={!!errors.notes}
          aria-describedby={errors.notes ? "notes-error" : undefined}
        />
        {errors.notes && (
          <span className="field-error" id="notes-error">
            {errors.notes}
          </span>
        )}
      </label>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">
          Website
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="request-bottom">
        <p>
          A request, not a confirmed booking.
          <br />
          Your table is confirmed when we reply.
        </p>
        <button
          className="button"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <LoaderCircle className="spin" size={18} />
          ) : status === "success" ? (
            <Check size={18} />
          ) : (
            <CalendarDays size={18} />
          )}
          {status === "loading" ? "Sending request..." : "Request a table"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`form-message ${status}`}>
        {message}
      </p>
    </form>
  );
}
