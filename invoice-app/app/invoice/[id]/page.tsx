"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import { Invoice } from "@/lib/types";
import { getInvoices, saveInvoice, deleteInvoice } from "@/lib/store";

export default function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");

  useEffect(() => {
    const invoices = getInvoices();
    const found = invoices.find((i) => i.id === id);
    if (found) setInvoice(found);
    else router.push("/");
  }, [id, router]);

  if (!invoice) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="ml-64 flex-1 p-8 flex items-center justify-center">
          <p className="text-gray-500">Loading...</p>
        </main>
      </div>
    );
  }

  const handleSave = () => {
    saveInvoice(invoice);
    router.push("/");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this invoice?")) {
      deleteInvoice(invoice.id);
      router.push("/");
    }
  };

  const handlePrint = () => {
    setActiveTab("preview");
    setTimeout(() => window.print(), 300);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1
              className="text-2xl font-bold text-charcoal"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Edit Invoice {invoice.invoiceNumber}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Update invoice details
            </p>
          </div>
          <div className="flex gap-3 no-print">
            <button onClick={handleDelete} className="btn-outline text-red-500 border-red-200 hover:border-red-400 hover:text-red-600">
              Delete
            </button>
            <button onClick={handlePrint} className="btn-outline">
              Print / PDF
            </button>
            <button onClick={handleSave} className="btn-primary">
              Save Changes
            </button>
          </div>
        </div>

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

        <div className="flex gap-8">
          <div
            className={`flex-1 card p-6 no-print ${
              activeTab === "form" ? "block" : "hidden lg:block"
            }`}
          >
            <InvoiceForm invoice={invoice} onChange={setInvoice} />
          </div>
          <div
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
