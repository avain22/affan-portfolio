import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          message: "Too many submissions. Please wait a few minutes and try again.",
        },
        { status: 429 },
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID_BODY",
          message: "Invalid request payload.",
        },
        { status: 400 },
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      // Honeypot trigger: silently pretend success to deter bots
      const isHoneypotTriggered = parsed.error.issues.some((issue) =>
        issue.path.includes("website"),
      );
      if (isHoneypotTriggered) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }

      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please review all required fields and try again.",
        },
        { status: 400 },
      );
    }

    const { fullName, email, subject, message, startedAt } = parsed.data;

    // Anti-bot minimum fill-time guard (1.2 seconds)
    if (typeof startedAt === "number" && Date.now() - startedAt < 1200) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "AFFAN Portfolio <onboarding@resend.dev>";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          message:
            "Email service credentials are not configured yet. Configure RESEND_API_KEY and CONTACT_TO_EMAIL in environment variables.",
        },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[AFFAN Portfolio] ${subject}`,
      text: `New message from ${fullName} (${email})\n\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; color: #0f1420; line-height: 1.6;">
          <h2 style="margin: 0 0 12px;">New Portfolio Contact Submission</h2>
          <p style="margin: 0 0 6px;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
          <div style="padding: 16px; background: #f4f7fc; border-radius: 8px; border: 1px solid #d9e2f2;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "Unable to deliver email right now. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        message: "An unexpected server error occurred.",
      },
      { status: 500 },
    );
  }
}
