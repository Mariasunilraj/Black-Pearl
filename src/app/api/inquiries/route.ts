import { NextResponse } from "next/server";
import { saveInquiry, type InquiryKind } from "@/lib/inquiries";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const kind = body.kind === "supplier" || body.kind === "buyer" ? body.kind : null;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (!kind || name.length < 2 || !emailPattern.test(email)) {
      return NextResponse.json({ error: "Please provide a valid name and email address." }, { status: 400 });
    }
    const inquiry = Object.fromEntries(Object.entries(body).map(([key, value]) => [key, String(value ?? "").trim()])) as Record<string, string>;
    await saveInquiry({ ...inquiry, kind: kind as InquiryKind, name, email, createdAt: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We could not receive this inquiry. Please try again." }, { status: 400 });
  }
}
