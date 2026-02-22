"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Logo from "@/components/Logo";
import { Invoice, Quote } from "@/lib/types";
import { getInvoices, getQuotes, deleteInvoice, deleteQuote } from "@/lib/store";
import {
  formatCurrency,
  formatDate,
  calculateSubtotal,
  calculateVAT,
  calculateTotal,
  calculateQuoteSubtotal,
  getStatusColor,
} from "@/lib/utils";

export default function DashboardPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [activeTab, setActiveTab] = useState<"invoices" | "quotes">("invoices");

  useEffect(() => {
    setInvoices(getInvoices());
    setQuotes(getQuotes());
  }, []);

  const getInvoiceTotal = (invoice: Invoice) => {
    const sub = calculateSubtotal(invoice.items);
    const vat = calculateVAT(sub, invoice.vatRate);
    return calculateTotal(sub, vat);
  };

  const getQuoteTotal = (quote: Quote) => {
    const sub = calculateQuoteSubtotal(quote.items);
    const vat = calculateVAT(sub, quote.vatRate);
    return calculateTotal(sub, vat);
  };

  const handleDeleteInvoice = (id: string) => {
    if (confirm("Delete this invoice?")) {
      deleteInvoice(id);
      setInvoices(getInvoices());
    }
  };

  const handleDeleteQuote = (id: string) => {
    if (confirm("Delete this quote?")) {
      deleteQuote(id);
      setQuotes(getQuotes());
    }
  };

  const totalRevenue = invoices
    .filter((i) => i.status === "paid")
    .reduce((sum, i) => sum + getInvoiceTotal(i), 0);
  const pendingAmount = invoices
    .filter((i) => i.status === "sent")
    .reduce((sum, i) => sum + getInvoiceTotal(i), 0);
  const overdueAmount = invoices
    .filter((i) => i.status === "overdue")
    .reduce((sum, i) => sum + getInvoiceTotal(i), 0);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1
              className="text-3xl font-bold text-charcoal"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your invoices and quotes
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/invoice/new" className="btn-primary inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              New Invoice
            </Link>
            <Link href="/quote/new" className="btn-secondary inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              New Quote
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">
              Total Invoices
            </p>
            <p className="text-2xl font-bold text-charcoal mt-1">
              {invoices.length}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs uppercase tracking-wider text-deep-green font-medium">
              Paid Revenue
            </p>
            <p className="text-2xl font-bold text-deep-green mt-1">
              {formatCurrency(totalRevenue)}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs uppercase tracking-wider text-gold font-medium">
              Pending
            </p>
            <p className="text-2xl font-bold text-gold mt-1">
              {formatCurrency(pendingAmount)}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs uppercase tracking-wider text-red-500 font-medium">
              Overdue
            </p>
            <p className="text-2xl font-bold text-red-500 mt-1">
              {formatCurrency(overdueAmount)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white rounded-lg p-1 w-fit border border-gray-200">
          <button
            onClick={() => setActiveTab("invoices")}
            className={`px-5 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === "invoices"
                ? "bg-charcoal text-white"
                : "text-gray-500 hover:text-charcoal"
            }`}
          >
            Invoices ({invoices.length})
          </button>
          <button
            onClick={() => setActiveTab("quotes")}
            className={`px-5 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === "quotes"
                ? "bg-charcoal text-white"
                : "text-gray-500 hover:text-charcoal"
            }`}
          >
            Quotes ({quotes.length})
          </button>
        </div>

        {/* Invoice List */}
        {activeTab === "invoices" && (
          <div className="card overflow-hidden">
            {invoices.length === 0 ? (
              <div className="p-12 text-center">
                <div className="mb-4 opacity-30">
                  <Logo size="lg" variant="gold" />
                </div>
                <p className="text-gray-400 mb-4">No invoices yet</p>
                <Link href="/invoice/new" className="btn-primary">
                  Create Your First Invoice
                </Link>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Invoice
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Client
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Date
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Status
                    </th>
                    <th className="text-right py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Amount
                    </th>
                    <th className="text-right py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-gray-50 hover:bg-ivory/50 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <Link
                          href={`/invoice/${invoice.id}`}
                          className="font-semibold text-charcoal hover:text-gold transition-colors"
                        >
                          {invoice.invoiceNumber}
                        </Link>
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-600">
                        {invoice.client.name || "—"}
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-500">
                        {formatDate(invoice.issueDate)}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(
                            invoice.status
                          )}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right font-semibold text-charcoal">
                        {formatCurrency(getInvoiceTotal(invoice))}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/invoice/${invoice.id}`}
                            className="text-gray-400 hover:text-gold transition-colors"
                            title="Edit"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                            </svg>
                          </Link>
                          <button
                            onClick={() => handleDeleteInvoice(invoice.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Quotes List */}
        {activeTab === "quotes" && (
          <div className="card overflow-hidden">
            {quotes.length === 0 ? (
              <div className="p-12 text-center">
                <div className="mb-4 opacity-30">
                  <Logo size="lg" variant="gold" />
                </div>
                <p className="text-gray-400 mb-4">No quotes yet</p>
                <Link href="/quote/new" className="btn-primary">
                  Create Your First Quote
                </Link>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Quote
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Client
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Date
                    </th>
                    <th className="text-left py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Status
                    </th>
                    <th className="text-right py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Amount
                    </th>
                    <th className="text-right py-3 px-5 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.map((quote) => (
                    <tr
                      key={quote.id}
                      className="border-b border-gray-50 hover:bg-ivory/50 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <Link
                          href={`/quote/${quote.id}`}
                          className="font-semibold text-charcoal hover:text-gold transition-colors"
                        >
                          {quote.quoteNumber}
                        </Link>
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-600">
                        {quote.client.name || "—"}
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-500">
                        {formatDate(quote.issueDate)}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(
                            quote.status
                          )}`}
                        >
                          {quote.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right font-semibold text-charcoal">
                        {formatCurrency(getQuoteTotal(quote))}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/quote/${quote.id}`}
                            className="text-gray-400 hover:text-gold transition-colors"
                            title="Edit"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                            </svg>
                          </Link>
                          <button
                            onClick={() => handleDeleteQuote(quote.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
