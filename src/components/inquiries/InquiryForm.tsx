"use client";
import { FormEvent, useState } from "react";

export function InquiryForm({ kind }: { kind: "supplier" | "buyer" }) {
  const [status, setStatus] = useState<string>("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("Sending…");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, kind }) });
    setStatus(response.ok ? "Received — our team will follow up shortly." : ((await response.json()).error ?? "Please check the form."));
    if (response.ok) form.reset();
  }
  return <form onSubmit={submit} className="space-y-5">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="space-y-2"><span className="font-mono text-[11px] uppercase tracking-[.15em] text-ivory-muted">Name / Company</span><input required minLength={2} name="name" className="w-full border border-hairline bg-obsidian px-4 py-3 text-ivory outline-none focus:border-copper" /></label>
      <label className="space-y-2"><span className="font-mono text-[11px] uppercase tracking-[.15em] text-ivory-muted">Work email</span><input required type="email" name="email" className="w-full border border-hairline bg-obsidian px-4 py-3 text-ivory outline-none focus:border-copper" /></label>
    </div>
    <label className="block space-y-2"><span className="font-mono text-[11px] uppercase tracking-[.15em] text-ivory-muted">{kind === "supplier" ? "Material / monthly volume" : "Product / quantity required"}</span><input required name="requirements" className="w-full border border-hairline bg-obsidian px-4 py-3 text-ivory outline-none focus:border-copper" /></label>
    <label className="block space-y-2"><span className="font-mono text-[11px] uppercase tracking-[.15em] text-ivory-muted">Message</span><textarea name="message" rows={4} className="w-full border border-hairline bg-obsidian px-4 py-3 text-ivory outline-none focus:border-copper" /></label>
    <button className="bg-copper px-5 py-3 font-mono text-xs tracking-[.14em] text-obsidian uppercase hover:bg-copper-bright">Submit inquiry</button>
    {status && <p aria-live="polite" className="text-sm text-copper-bright">{status}</p>}
  </form>;
}
