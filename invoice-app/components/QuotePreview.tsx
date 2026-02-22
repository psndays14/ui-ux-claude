"use client";

import { Quote } from "@/lib/types";
import { COMPANY } from "@/lib/constants";
import {
  formatCurrency,
  formatDate,
  calculateQuoteSubtotal,
  calculateVAT,
  calculateTotal,
} from "@/lib/utils";
import Logo from "./Logo";

interface QuotePreviewProps {
  quote: Quote;
}

export default function QuotePreview({ quote }: QuotePreviewProps) {
  const subtotal = calculateQuoteSubtotal(quote.items);
  const vat = calculateVAT(subtotal, quote.vatRate);
  const total = calculateTotal(subtotal, vat);

  return (
    <div
      id="quote-preview"
      className="bg-white w-[794px] min-h-[1123px] mx-auto shadow-xl relative overflow-hidden"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      {/* Gold accent top bar */}
      <div className="h-1.5 bg-gold w-full" />

      {/* Header */}
      <div className="px-12 pt-10 pb-6 flex justify-between items-start">
        <div>
          <Logo size="md" variant="dark" />
        </div>
        <div className="text-right">
          <h1
            className="text-4xl font-bold tracking-wider text-charcoal"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            QUOTE
          </h1>
          <div className="mt-3 space-y-1 text-sm text-gray-500">
            <p>
              <span className="font-medium text-charcoal">Quote No:</span>{" "}
              {quote.quoteNumber}
            </p>
            <p>
              <span className="font-medium text-charcoal">Issue Date:</span>{" "}
              {formatDate(quote.issueDate)}
            </p>
            {quote.validUntil && (
              <p>
                <span className="font-medium text-charcoal">Valid Until:</span>{" "}
                {formatDate(quote.validUntil)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-12 h-px bg-gradient-to-r from-gold via-gold/50 to-transparent" />

      {/* Client & Company */}
      <div className="px-12 py-6 grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
            Prepared For
          </h3>
          <p className="text-sm font-semibold text-charcoal">
            {quote.client.name}
          </p>
          {quote.client.company && (
            <p className="text-sm text-gray-600">{quote.client.company}</p>
          )}
          <p className="text-sm text-gray-500 mt-1">
            {quote.client.address}
          </p>
          <p className="text-sm text-gray-500">
            {quote.client.city}
            {quote.client.country && `, ${quote.client.country}`}
          </p>
        </div>
        <div className="text-right">
          <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
            From
          </h3>
          <p className="text-sm font-semibold text-charcoal">{COMPANY.name}</p>
          <p className="text-sm text-gray-500 mt-1">{COMPANY.address}</p>
          <p className="text-sm text-gray-500">
            {COMPANY.city}, {COMPANY.country}
          </p>
          <p className="text-sm text-gray-500 mt-1">{COMPANY.phone}</p>
          <p className="text-sm text-gray-500">{COMPANY.email}</p>
        </div>
      </div>

      {/* Project Summary */}
      {quote.projectSummary && (
        <div className="px-12 mb-4">
          <div className="bg-ivory rounded-lg p-5">
            <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-2">
              Project Summary
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {quote.projectSummary}
            </p>
            {quote.scopeOfWork.length > 0 && (
              <div className="mt-3">
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Scope of Work
                </p>
                <ul className="space-y-1">
                  {quote.scopeOfWork.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-600 flex items-start gap-2"
                    >
                      <span className="text-gold mt-0.5">&#9670;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quote Table */}
      <div className="px-12 mt-2">
        <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
          Quote Summary
        </h3>
        <table className="w-full">
          <thead>
            <tr className="bg-charcoal text-white">
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider font-semibold rounded-tl-md">
                Description
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider font-semibold w-36 rounded-tr-md">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {quote.items.map((item, index) => (
              <tr
                key={item.id}
                className={index % 2 === 0 ? "bg-ivory/50" : "bg-white"}
              >
                <td className="py-3 px-4 text-sm text-charcoal">
                  {item.description}
                </td>
                <td className="py-3 px-4 text-sm text-right font-medium text-charcoal">
                  {formatCurrency(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mt-4">
          <div className="w-72">
            <div className="flex justify-between py-2 px-4 text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between py-2 px-4 text-sm border-b border-gray-200">
              <span className="text-gray-500">VAT ({quote.vatRate}%)</span>
              <span className="font-medium">{formatCurrency(vat)}</span>
            </div>
            <div className="flex justify-between py-3 px-4 bg-gold rounded-md mt-2">
              <span className="text-white font-semibold text-sm uppercase tracking-wider">
                Grand Total
              </span>
              <span className="text-white font-bold text-lg">
                {formatCurrency(total)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Schedule */}
      {quote.paymentSchedule.length > 0 && (
        <div className="px-12 mt-8">
          <div className="bg-ivory rounded-lg p-5">
            <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
              Payment Terms
            </h3>
            <div className="space-y-2">
              {quote.paymentSchedule.map((term, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <span className="text-sm text-gray-600">{term.label}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-charcoal">
                      {term.percentage}%
                    </span>
                    <span className="text-sm text-gray-500 w-28 text-right">
                      {formatCurrency(total * (term.percentage / 100))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Notes */}
      {quote.notes && (
        <div className="px-12 mt-6 text-center">
          <p className="text-sm text-gray-500 italic">{quote.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="mx-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="px-12 py-4 flex justify-between items-center text-[10px] text-gray-400">
          <span>{COMPANY.address}, {COMPANY.city}, {COMPANY.country}</span>
          <span>{COMPANY.phone}</span>
          <span>{COMPANY.email}</span>
          <span>{COMPANY.website}</span>
        </div>
        <div className="h-1.5 bg-gold w-full" />
      </div>
    </div>
  );
}
