import { promises as fs } from "node:fs";
import path from "node:path";

export type InquiryKind = "supplier" | "buyer";
export type Inquiry = { kind: InquiryKind; createdAt: string; [key: string]: string };

const storePath = path.join(process.cwd(), ".data", "inquiries.json");

export async function saveInquiry(inquiry: Inquiry) {
  await fs.mkdir(path.dirname(storePath), { recursive: true });
  let existing: Inquiry[] = [];
  try { existing = JSON.parse(await fs.readFile(storePath, "utf8")) as Inquiry[]; } catch { /* first submission */ }
  existing.push(inquiry);
  await fs.writeFile(storePath, JSON.stringify(existing, null, 2), "utf8");
  console.info(`[BLACKPEARL] ${inquiry.kind} inquiry received`, inquiry.email);
}
