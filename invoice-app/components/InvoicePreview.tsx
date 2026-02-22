"use client";

import { Invoice } from "@/lib/types";
import { COMPANY, BANK } from "@/lib/constants";
import {
  formatCurrency,
  formatDate,
  calculateSubtotal,
  calculateVAT,
  calculateTotal,
} from "@/lib/utils";
import Logo from "./Logo";

interface InvoicePreviewProps {
  invoice: Invoice;
}

export default function InvoicePreview({ invoice }: InvoicePreviewProps) {
  const subtotal = calculateSubtotal(invoice.items);
  const vat = calculateVAT(subtotal, invoice.vatRate);
  const total = calculateTotal(subtotal, vat);

  return (
    <div
      id="invoice-preview"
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
            INVOICE
          </h1>
          <div className="mt-3 space-y-1 text-sm text-gray-500">
            <p>
              <span className="font-medium text-charcoal">Invoice No:</span>{" "}
              {invoice.invoiceNumber}
            </p>
            <p>
              <span className="font-medium text-charcoal">Issue Date:</span>{" "}
              {formatDate(invoice.issueDate)}
            </p>
            {invoice.dueDate && (
              <p>
                <span className="font-medium text-charcoal">Due Date:</span>{" "}
                {formatDate(invoice.dueDate)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-12 h-px bg-gradient-to-r from-gold via-gold/50 to-transparent" />

      {/* Bill To & Company Info */}
      <div className="px-12 py-6 grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
            Bill To
          </h3>
          <p className="text-sm font-semibold text-charcoal">
            {invoice.client.name}
          </p>
          {invoice.client.company && (
            <p className="text-sm text-gray-600">{invoice.client.company}</p>
          )}
          <p className="text-sm text-gray-500 mt-1">
            {invoice.client.address}
          </p>
          <p className="text-sm text-gray-500">
            {invoice.client.city}
            {invoice.client.country && `, ${invoice.client.country}`}
          </p>
          {invoice.client.email && (
            <p className="text-sm text-gray-500 mt-1">
              {invoice.client.email}
            </p>
          )}
          {invoice.client.phone && (
            <p className="text-sm text-gray-500">{invoice.client.phone}</p>
          )}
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
          <p className="text-sm text-gray-500">{COMPANY.website}</p>
        </div>
      </div>

      {/* Items Table */}
      <div className="px-12 mt-2">
        <table className="w-full">
          <thead>
            <tr className="bg-charcoal text-white">
              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider font-semibold rounded-tl-md">
                Description
              </th>
              <th className="text-center py-3 px-4 text-xs uppercase tracking-wider font-semibold w-20">
                Qty
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider font-semibold w-32">
                Unit Price
              </th>
              <th className="text-right py-3 px-4 text-xs uppercase tracking-wider font-semibold w-32 rounded-tr-md">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr
                key={item.id}
                className={index % 2 === 0 ? "bg-ivory/50" : "bg-white"}
              >
                <td className="py-3 px-4 text-sm text-charcoal">
                  {item.description}
                </td>
                <td className="py-3 px-4 text-sm text-center text-gray-600">
                  {item.qty}
                </td>
                <td className="py-3 px-4 text-sm text-right text-gray-600">
                  {formatCurrency(item.unitPrice)}
                </td>
                <td className="py-3 px-4 text-sm text-right font-medium text-charcoal">
                  {formatCurrency(item.qty * item.unitPrice)}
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
              <span className="font-medium text-charcoal">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <div className="flex justify-between py-2 px-4 text-sm border-b border-gray-200">
              <span className="text-gray-500">
                VAT ({invoice.vatRate}%)
              </span>
              <span className="font-medium text-charcoal">
                {formatCurrency(vat)}
              </span>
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

      {/* Payment Terms */}
      <div className="px-12 mt-8">
        <div className="bg-ivory rounded-lg p-5">
          <h3 className="text-xs uppercase tracking-widest text-gold font-semibold mb-3">
            Payment Terms
          </h3>
          {invoice.paymentTerms && (
            <p className="text-sm text-gray-600 mb-3">
              {invoice.paymentTerms}
            </p>
          )}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                Payment Method
              </p>
              <p className="font-medium text-charcoal">Bank Wire Transfer</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                Bank Name
              </p>
              <p className="font-medium text-charcoal">{BANK.bankName}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                Account Name
              </p>
              <p className="font-medium text-charcoal">{BANK.accountName}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                IBAN
              </p>
              <p className="font-medium text-charcoal">{BANK.iban}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                SWIFT / BIC
              </p>
              <p className="font-medium text-charcoal">{BANK.swiftBic}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div className="px-12 mt-4">
          <p className="text-xs text-gray-400 italic">{invoice.notes}</p>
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
