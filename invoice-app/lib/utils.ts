import { LineItem, QuoteSummary } from "./types";

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function generateInvoiceNumber(): string {
  const prefix = "ZAFC";
  const num = Math.floor(Math.random() * 900) + 100;
  return `${prefix}${num}`;
}

export function generateQuoteNumber(): string {
  const prefix = "ZAFQ";
  const num = Math.floor(Math.random() * 900) + 100;
  return `${prefix}${num}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function calculateSubtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
}

export function calculateQuoteSubtotal(items: QuoteSummary[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function calculateVAT(subtotal: number, vatRate: number): number {
  return subtotal * (vatRate / 100);
}

export function calculateTotal(subtotal: number, vat: number): number {
  return subtotal + vat;
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "paid":
    case "accepted":
      return "bg-deep-green text-white";
    case "sent":
      return "bg-gold text-white";
    case "draft":
      return "bg-gray-400 text-white";
    case "overdue":
    case "rejected":
      return "bg-red-500 text-white";
    default:
      return "bg-gray-400 text-white";
  }
}
