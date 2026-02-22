"use client";

import { useState } from "react";
import { Invoice, LineItem } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface InvoiceFormProps {
  invoice: Invoice;
  onChange: (invoice: Invoice) => void;
}

export default function InvoiceForm({ invoice, onChange }: InvoiceFormProps) {
  const updateField = (field: keyof Invoice, value: unknown) => {
    onChange({ ...invoice, [field]: value });
  };

  const updateClient = (field: string, value: string) => {
    onChange({
      ...invoice,
      client: { ...invoice.client, [field]: value },
    });
  };

  const addItem = () => {
    const newItem: LineItem = {
      id: generateId(),
      description: "",
      qty: 1,
      unitPrice: 0,
    };
    onChange({ ...invoice, items: [...invoice.items, newItem] });
  };

  const updateItem = (id: string, field: keyof LineItem, value: unknown) => {
    onChange({
      ...invoice,
      items: invoice.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const removeItem = (id: string) => {
    onChange({
      ...invoice,
      items: invoice.items.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-8">
      {/* Invoice Details */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Invoice Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Invoice Number
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.invoiceNumber}
              onChange={(e) => updateField("invoiceNumber", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Status
            </label>
            <select
              className="input-field"
              value={invoice.status}
              onChange={(e) => updateField("status", e.target.value)}
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Issue Date
            </label>
            <input
              type="date"
              className="input-field"
              value={invoice.issueDate}
              onChange={(e) => updateField("issueDate", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Due Date
            </label>
            <input
              type="date"
              className="input-field"
              value={invoice.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              VAT Rate (%)
            </label>
            <input
              type="number"
              className="input-field"
              value={invoice.vatRate}
              onChange={(e) =>
                updateField("vatRate", parseFloat(e.target.value) || 0)
              }
            />
          </div>
        </div>
      </section>

      {/* Client Info */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Client Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Client Name
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.client.name}
              onChange={(e) => updateClient("name", e.target.value)}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Company
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.client.company}
              onChange={(e) => updateClient("company", e.target.value)}
              placeholder="Acme Corp"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Address
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.client.address}
              onChange={(e) => updateClient("address", e.target.value)}
              placeholder="123 Main Street"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              City
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.client.city}
              onChange={(e) => updateClient("city", e.target.value)}
              placeholder="Paris"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Country
            </label>
            <input
              type="text"
              className="input-field"
              value={invoice.client.country}
              onChange={(e) => updateClient("country", e.target.value)}
              placeholder="France"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Email
            </label>
            <input
              type="email"
              className="input-field"
              value={invoice.client.email}
              onChange={(e) => updateClient("email", e.target.value)}
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Phone
            </label>
            <input
              type="tel"
              className="input-field"
              value={invoice.client.phone}
              onChange={(e) => updateClient("phone", e.target.value)}
              placeholder="+33 6 00 00 00 00"
            />
          </div>
        </div>
      </section>

      {/* Line Items */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm uppercase tracking-widest text-gold font-semibold">
            Line Items
          </h3>
          <button onClick={addItem} className="btn-outline text-xs">
            + Add Item
          </button>
        </div>
        <div className="space-y-3">
          {invoice.items.map((item, index) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-3 items-end bg-ivory/50 rounded-lg p-3"
            >
              <div className="col-span-5">
                {index === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Description
                  </label>
                )}
                <input
                  type="text"
                  className="input-field"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(item.id, "description", e.target.value)
                  }
                  placeholder="Service description"
                />
              </div>
              <div className="col-span-2">
                {index === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Qty
                  </label>
                )}
                <input
                  type="number"
                  className="input-field text-center"
                  value={item.qty}
                  onChange={(e) =>
                    updateItem(item.id, "qty", parseInt(e.target.value) || 0)
                  }
                  min={1}
                />
              </div>
              <div className="col-span-2">
                {index === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Unit Price
                  </label>
                )}
                <input
                  type="number"
                  className="input-field text-right"
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateItem(
                      item.id,
                      "unitPrice",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  min={0}
                  step={0.01}
                />
              </div>
              <div className="col-span-2">
                {index === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Total
                  </label>
                )}
                <div className="input-field bg-gray-50 text-right font-medium text-charcoal">
                  {(item.qty * item.unitPrice).toLocaleString("en-US", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </div>
              </div>
              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                  title="Remove item"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Notes & Payment Terms */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Additional Details
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Payment Terms
            </label>
            <textarea
              className="input-field"
              rows={2}
              value={invoice.paymentTerms}
              onChange={(e) => updateField("paymentTerms", e.target.value)}
              placeholder="Payment due within 30 days of invoice date"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Notes
            </label>
            <textarea
              className="input-field"
              rows={2}
              value={invoice.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Thank you for your business"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
