import { NextResponse } from "next/server";
import {
  CONTACT_FORM_RECIPIENT,
  CONTACT_FORM_SUBJECT,
  EMAIL,
} from "@/lib/site";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

type ContactBody = {
  name?: unknown;
  business?: unknown;
  email?: unknown;
  phone?: unknown;
  interest?: unknown;
  message?: unknown;
  company_website?: unknown;
  recipient?: unknown;
  to?: unknown;
};

function asTrimmed(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function allowRequest(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  if (!allowRequest(clientIp(req))) {
    return fail(
      `Too many submissions. Wait a few minutes, or email ${EMAIL}.`,
      429
    );
  }

  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return fail("The form could not be read. Please try again.", 400);
  }

  const honeypot = asTrimmed(body.company_website, 200);
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const name = asTrimmed(body.name, 120);
  const business = asTrimmed(body.business, 160);
  const email = asTrimmed(body.email, 160);
  const phone = asTrimmed(body.phone, 40);
  const interest = asTrimmed(body.interest, 200);
  const message = asTrimmed(body.message, 4000);

  if (!name) {
    return fail("Please enter your name.", 400);
  }
  if (!email && !phone) {
    return fail("Please enter an email address or a phone number.", 400);
  }
  if (email && !isEmail(email)) {
    return fail("Please enter a valid email address.", 400);
  }
  if (phone && !isPhone(phone)) {
    return fail("Please enter a valid phone number.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return fail(
      `The contact form is not connected to email yet. Please email ${EMAIL}.`,
      503
    );
  }

  const text = [
    `Name: ${name}`,
    `Business: ${business || "(not given)"}`,
    `Email: ${email || "(not given)"}`,
    `Phone: ${phone || "(not given)"}`,
    `Interest: ${interest || "(not given)"}`,
    "",
    message || "(no message)",
  ].join("\n");

  try {
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_FORM_RECIPIENT],
        reply_to: email || undefined,
        subject: CONTACT_FORM_SUBJECT,
        text,
      }),
    });

    if (!send.ok) {
      return fail(
        `The form could not be sent. Please email ${EMAIL}.`,
        502
      );
    }

    return NextResponse.json({
      ok: true,
      subject: CONTACT_FORM_SUBJECT,
    });
  } catch {
    return fail(`The form could not be sent. Please email ${EMAIL}.`, 502);
  }
}
