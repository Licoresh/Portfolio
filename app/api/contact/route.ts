import { NextResponse } from "next/server";

const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "canetejolo0@gmail.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();
    const honey = String(body?._honey || "").trim();

    if (honey) {
      return NextResponse.json({ ok: true });
    }

    if (name.length < 2 || !email.includes("@") || subject.length < 2 || message.length < 10) {
      return NextResponse.json({ error: "Please fill in all fields correctly." }, { status: 400 });
    }

    // Option 1: Resend (set RESEND_API_KEY in Netlify / .env.local)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
          to: [CONTACT_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const err = await res.text().catch(() => "");
        console.error("Resend error:", err);
        return NextResponse.json({ error: "Email service rejected the request." }, { status: 502 });
      }
      return NextResponse.json({ ok: true, provider: "resend" });
    }

    // Option 2: Formspree (set FORMSPREE_ENDPOINT in Netlify / .env.local)
    const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
    if (formspreeUrl) {
      const res = await fetch(formspreeUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        return NextResponse.json({ error: "Form service rejected the request." }, { status: 502 });
      }
      return NextResponse.json({ ok: true, provider: "formspree" });
    }

    // Option 3: Web3Forms (uses env var if set, otherwise configured access key)
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY || "f2341632-e8c7-449a-b046-3c3a2ba89b0e";
    if (web3FormsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        return NextResponse.json({ error: "Form service rejected the request." }, { status: 502 });
      }
      return NextResponse.json({ ok: true, provider: "web3forms" });
    }

    return NextResponse.json(
      { error: "Email provider not configured yet.", fallback: "mailto" },
      { status: 503 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
