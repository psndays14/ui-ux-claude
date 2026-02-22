"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import QuoteForm from "@/components/QuoteForm";
import QuotePreview from "@/components/QuotePreview";
import { Quote } from "@/lib/types";
import { getQuotes, saveQuote, deleteQuote } from "@/lib/store";

export default function EditQuotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");

  useEffect(() => {
    const quotes = getQuotes();
    const found = quotes.find((q) => q.id === id);
    if (found) setQuote(found);
    else router.push("/");
  }, [id, router]);

  if (!quote) {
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
    saveQuote(quote);
    router.push("/");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this quote?")) {
      deleteQuote(quote.id);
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
              Edit Quote {quote.quoteNumber}
            </h1>
            <p className="text-sm text-gray-500 mt-1">Update quote details</p>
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
            <QuoteForm quote={quote} onChange={setQuote} />
          </div>
          <div
            className={`${
              activeTab === "preview" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="sticky top-8">
              <div className="transform scale-[0.6] origin-top-left">
                <QuotePreview quote={quote} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
