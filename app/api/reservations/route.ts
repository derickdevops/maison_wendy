import { NextRequest, NextResponse } from "next/server";
import {
  createLimiter,
  isAllowedOrigin,
  validateReservation,
} from "@/lib/reservation";

export const runtime = "nodejs";
const allow = createLimiter();
const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  if (
    !isAllowedOrigin(
      request.headers.get("origin"),
      request.headers.get("host"),
      process.env.SITE_URL,
    )
  )
    return fail("This request could not be verified.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("Use a JSON request.", 415);
  if (!allow())
    return fail("Too many requests. Please try again in a minute.", 429);
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail("Please complete the form.", 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16_000) {
        await reader.cancel();
        return fail("Request is too large.", 413);
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail("The form could not be read. Please try again.", 400);
  }
  const { data, errors } = validateReservation(input);
  if (!data)
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  const elapsed = Date.now() - data.startedAt;
  if (
    data.website ||
    !Number.isFinite(data.startedAt) ||
    elapsed < 3000 ||
    elapsed > 86_400_000
  )
    return fail(
      "Please wait a moment and try again, or refresh this page.",
      400,
    );
  const { RESEND_API_KEY, RESERVATION_FROM_EMAIL, RESERVATION_TO_EMAIL } =
    process.env;
  if (!RESEND_API_KEY || !RESERVATION_FROM_EMAIL || !RESERVATION_TO_EMAIL)
    return fail(
      "Reservation requests are not available yet. No booking has been made. Please try again later.",
      503,
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: RESERVATION_FROM_EMAIL,
        to: [RESERVATION_TO_EMAIL],
        reply_to: data.email,
        subject: `Table request: ${data.date}, ${data.time}, ${data.guests} guests`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nDate: ${data.date}\nTime: ${data.time}\nGuests: ${data.guests}\n\nNotes: ${data.notes || "None"}\n\nThis is a request, not a confirmed booking.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok)
      return fail(
        "Your request could not be sent. No booking has been made. Please try again later.",
        502,
      );
    const body = await response.json();
    if (typeof body.id !== "string" || !body.id)
      return fail(
        "Request delivery could not be confirmed. Please try again later.",
        502,
      );
    return NextResponse.json({
      message:
        "Your request has been accepted for email delivery. Your table is only confirmed when the restaurant replies.",
    });
  } catch {
    return fail(
      "The email service is unavailable. No booking has been made. Please try again later.",
      502,
    );
  }
}
