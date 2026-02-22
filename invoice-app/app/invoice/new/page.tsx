"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import { Invoice } from "@/lib/types";
import { generateId, generateInvoiceNumber } from "@/lib/utils";
import { saveInvoice } from "@/lib/store";
import { VAT_RATE } from "@/lib/constants";

function createBlankInvoice(): Invoice {
  return {
    id: generateId(),
    invoiceNumber: generateInvoiceNumber(),
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: "",
    client: {
      name: "",
      company: "",
      address: "",
      city: "",
      country: "",
      email: "",
      phone: "",
    },
    items: [
      { id: generateId(), description: "", qty: 1, unitPrice: 0 },
    ],
    vatRate: VAT_RATE,
    notes: "",
    paymentTerms: "Payment due within 30 days of invoice date.",
    status: "draft",
    type: "invoice",
  };
}

export default function NewInvoicePage() {
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice>(createBlankInvoice);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");
  const previewRef = useRef<HTMLDivElement>(null);

  const handleSave = () => {
    saveInvoice(invoice);
    router.push("/");
  };

  const handlePrint = () => {
    setActiveTab("preview");
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1
              className="text-2xl font-bold text-charcoal"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              New Invoice
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Create a professional invoice
            </p>
          </div>
          <div className="flex gap-3 no-print">
            <button onClick={handlePrint} className="btn-outline">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18.75 12h.008v.008h-.008V12z" />
                </svg>
                Print / PDF
              </span>
            </button>
            <button onClick={handleSave} className="btn-primary">
              Save Invoice
            </button>
          </div>
        </div>

        {/* Tab Toggle (mobile-friendly) */}
        <div className="flex gap-2 mb-6 no-print">
          <button
            onClick={() => setActiveTab("form")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "form"
                ? "bg-charcoal text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            Edit
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "preview"
                ? "bg-charcoal text-white"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            Preview
          </button>
        </div>

        {/* Content */}
        <div className="flex gap-8">
          {/* Form */}
          <div
            className={`flex-1 card p-6 no-print ${
              activeTab === "form" ? "block" : "hidden lg:block"
            }`}
          >
            <InvoiceForm invoice={invoice} onChange={setInvoice} />
          </div>

          {/* Preview */}
          <div
            ref={previewRef}
            className={`${
              activeTab === "preview" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="sticky top-8">
              <div className="transform scale-[0.6] origin-top-left">
                <InvoicePreview invoice={invoice} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
