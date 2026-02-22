export interface LineItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  website: string;
}

export interface ClientInfo {
  name: string;
  company: string;
  address: string;
  city: string;
  country: string;
  email: string;
  phone: string;
}

export interface BankDetails {
  bankName: string;
  accountName: string;
  iban: string;
  swiftBic: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  client: ClientInfo;
  items: LineItem[];
  vatRate: number;
  notes: string;
  paymentTerms: string;
  status: "draft" | "sent" | "paid" | "overdue";
  type: "invoice" | "quote";
}

export interface QuoteSummary {
  id: string;
  description: string;
  amount: number;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  issueDate: string;
  validUntil: string;
  client: ClientInfo;
  projectSummary: string;
  scopeOfWork: string[];
  items: QuoteSummary[];
  vatRate: number;
  paymentSchedule: { label: string; percentage: number }[];
  notes: string;
  status: "draft" | "sent" | "accepted" | "rejected";
}
