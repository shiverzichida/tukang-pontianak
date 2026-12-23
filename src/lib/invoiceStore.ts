import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import {
  DEFAULT_INVOICES,
  INVOICE_STATUSES,
  type Invoice,
  type InvoiceItem,
  type InvoiceStatus,
} from "@/lib/invoiceTypes";

export {
  DEFAULT_INVOICES,
  INVOICE_STATUSES,
  type Invoice,
  type InvoiceItem,
  type InvoiceStatus,
};

const DATA_DIR = path.join(process.cwd(), "data");
const INVOICE_FILE = path.join(DATA_DIR, "invoices.json");
const SEED_HB_005_MARKER = path.join(DATA_DIR, ".seeded-hb-005");

async function writeInvoices(invoices: Invoice[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(INVOICE_FILE, JSON.stringify(invoices, null, 2), "utf8");
}

export async function getInvoices(): Promise<Invoice[]> {
  try {
    const raw = await fs.readFile(INVOICE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const list = parsed as Invoice[];
      const ids = new Set(list.map((inv) => inv.id));
      const hb005 = DEFAULT_INVOICES.find(
        (def) => def.id === "inv-harapan-bunda-005"
      );
      if (hb005 && !ids.has(hb005.id)) {
        let alreadySeeded = false;
        try {
          await fs.access(SEED_HB_005_MARKER);
          alreadySeeded = true;
        } catch {
          alreadySeeded = false;
        }
        if (!alreadySeeded) {
          const merged = [hb005, ...list];
          await writeInvoices(merged);
          await fs.writeFile(SEED_HB_005_MARKER, "1", "utf8");
          return merged;
        }
      }
      return list;
    }
    await writeInvoices(DEFAULT_INVOICES);
    return [...DEFAULT_INVOICES];
  } catch {
    await writeInvoices(DEFAULT_INVOICES);
    return [...DEFAULT_INVOICES];
  }
}

export async function getInvoiceById(id: string): Promise<Invoice | null> {
  const invoices = await getInvoices();
  return invoices.find((inv) => inv.id === id) || null;
}

export interface InvoiceInput {
  invoiceNumber: string;
  issueDate: string;
  dueDate?: string;
  status: InvoiceStatus;
  clientName: string;
  clientAddress: string;
  clientPhone?: string;
  projectCategory?: string;
  projectVolumeSummary?: string;
  items: InvoiceItem[];
  dpAmount?: number;
  bankInfo?: string;
  notes?: string;
}

function sanitizeItems(items?: InvoiceItem[]): InvoiceItem[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && item.title && item.title.trim())
    .map((item, idx) => ({
      id:
        (item.id || "").trim() ||
        `item-${idx + 1}-${crypto.randomBytes(2).toString("hex")}`,
      title: item.title.trim(),
      description: (item.description || "").trim(),
      qty: Math.max(0, Number(item.qty) || 0),
      unit: (item.unit || "pcs").trim() || "pcs",
      unitPrice: Math.max(0, Math.round(Number(item.unitPrice) || 0)),
    }));
}

export async function createInvoice(input: InvoiceInput): Promise<Invoice> {
  const invoices = await getInvoices();
  const id = `inv-${crypto.randomBytes(4).toString("hex")}`;
  const now = new Date().toISOString();

  const invoice: Invoice = {
    id,
    invoiceNumber:
      (input.invoiceNumber || "").trim() ||
      `INV/TP/${new Date().getFullYear()}/${String(new Date().getMonth() + 1).padStart(2, "0")}/${String(invoices.length + 1).padStart(3, "0")}`,
    issueDate:
      (input.issueDate || "").trim() || new Date().toISOString().slice(0, 10),
    dueDate: input.dueDate?.trim() || undefined,
    status: INVOICE_STATUSES.includes(input.status)
      ? input.status
      : "Belum Lunas",
    clientName: input.clientName.trim(),
    clientAddress: (input.clientAddress || "").trim(),
    clientPhone: input.clientPhone?.trim() || undefined,
    projectCategory: input.projectCategory?.trim() || undefined,
    projectVolumeSummary: input.projectVolumeSummary?.trim() || undefined,
    items: sanitizeItems(input.items),
    dpAmount: Math.max(0, Math.round(Number(input.dpAmount) || 0)),
    bankInfo: input.bankInfo?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  const next = [invoice, ...invoices];
  await writeInvoices(next);
  return invoice;
}

export async function updateInvoice(
  id: string,
  input: Partial<InvoiceInput>
): Promise<Invoice | null> {
  const invoices = await getInvoices();
  const idx = invoices.findIndex((inv) => inv.id === id);
  if (idx === -1) return null;

  const existing = invoices[idx];
  const updated: Invoice = {
    ...existing,
    invoiceNumber:
      input.invoiceNumber !== undefined
        ? input.invoiceNumber.trim() || existing.invoiceNumber
        : existing.invoiceNumber,
    issueDate:
      input.issueDate !== undefined
        ? input.issueDate.trim() || existing.issueDate
        : existing.issueDate,
    dueDate:
      input.dueDate !== undefined
        ? input.dueDate.trim() || undefined
        : existing.dueDate,
    status:
      input.status && INVOICE_STATUSES.includes(input.status)
        ? input.status
        : existing.status,
    clientName:
      input.clientName !== undefined
        ? input.clientName.trim() || existing.clientName
        : existing.clientName,
    clientAddress:
      input.clientAddress !== undefined
        ? input.clientAddress.trim()
        : existing.clientAddress,
    clientPhone:
      input.clientPhone !== undefined
        ? input.clientPhone.trim() || undefined
        : existing.clientPhone,
    projectCategory:
      input.projectCategory !== undefined
        ? input.projectCategory.trim() || undefined
        : existing.projectCategory,
    projectVolumeSummary:
      input.projectVolumeSummary !== undefined
        ? input.projectVolumeSummary.trim() || undefined
        : existing.projectVolumeSummary,
    items:
      input.items !== undefined ? sanitizeItems(input.items) : existing.items,
    dpAmount:
      input.dpAmount !== undefined
        ? Math.max(0, Math.round(Number(input.dpAmount) || 0))
        : existing.dpAmount,
    bankInfo:
      input.bankInfo !== undefined
        ? input.bankInfo.trim() || undefined
        : existing.bankInfo,
    notes:
      input.notes !== undefined
        ? input.notes.trim() || undefined
        : existing.notes,
    updatedAt: new Date().toISOString(),
  };

  invoices[idx] = updated;
  await writeInvoices(invoices);
  return updated;
}

export async function deleteInvoice(id: string): Promise<boolean> {
  const invoices = await getInvoices();
  const filtered = invoices.filter((inv) => inv.id !== id);
  if (filtered.length === invoices.length) return false;
  await writeInvoices(filtered);
  return true;
}
