"use client";

import { Quote, QuoteSummary } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface QuoteFormProps {
  quote: Quote;
  onChange: (quote: Quote) => void;
}

export default function QuoteForm({ quote, onChange }: QuoteFormProps) {
  const updateField = (field: keyof Quote, value: unknown) => {
    onChange({ ...quote, [field]: value });
  };

  const updateClient = (field: string, value: string) => {
    onChange({
      ...quote,
      client: { ...quote.client, [field]: value },
    });
  };

  const addItem = () => {
    const newItem: QuoteSummary = {
      id: generateId(),
      description: "",
      amount: 0,
    };
    onChange({ ...quote, items: [...quote.items, newItem] });
  };

  const updateItem = (id: string, field: keyof QuoteSummary, value: unknown) => {
    onChange({
      ...quote,
      items: quote.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const removeItem = (id: string) => {
    onChange({
      ...quote,
      items: quote.items.filter((item) => item.id !== id),
    });
  };

  const addScopeItem = () => {
    onChange({ ...quote, scopeOfWork: [...quote.scopeOfWork, ""] });
  };

  const updateScopeItem = (index: number, value: string) => {
    const updated = [...quote.scopeOfWork];
    updated[index] = value;
    onChange({ ...quote, scopeOfWork: updated });
  };

  const removeScopeItem = (index: number) => {
    onChange({
      ...quote,
      scopeOfWork: quote.scopeOfWork.filter((_, i) => i !== index),
    });
  };

  const updatePaymentSchedule = (
    index: number,
    field: "label" | "percentage",
    value: string | number
  ) => {
    const updated = [...quote.paymentSchedule];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...quote, paymentSchedule: updated });
  };

  const addPaymentTerm = () => {
    onChange({
      ...quote,
      paymentSchedule: [
        ...quote.paymentSchedule,
        { label: "", percentage: 0 },
      ],
    });
  };

  const removePaymentTerm = (index: number) => {
    onChange({
      ...quote,
      paymentSchedule: quote.paymentSchedule.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-8">
      {/* Quote Details */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Quote Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Quote Number
            </label>
            <input
              type="text"
              className="input-field"
              value={quote.quoteNumber}
              onChange={(e) => updateField("quoteNumber", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Status
            </label>
            <select
              className="input-field"
              value={quote.status}
              onChange={(e) => updateField("status", e.target.value)}
            >
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Issue Date
            </label>
            <input
              type="date"
              className="input-field"
              value={quote.issueDate}
              onChange={(e) => updateField("issueDate", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Valid Until
            </label>
            <input
              type="date"
              className="input-field"
              value={quote.validUntil}
              onChange={(e) => updateField("validUntil", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              VAT Rate (%)
            </label>
            <input
              type="number"
              className="input-field"
              value={quote.vatRate}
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
              value={quote.client.name}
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
              value={quote.client.company}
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
              value={quote.client.address}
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
              value={quote.client.city}
              onChange={(e) => updateClient("city", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Country
            </label>
            <input
              type="text"
              className="input-field"
              value={quote.client.country}
              onChange={(e) => updateClient("country", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Email
            </label>
            <input
              type="email"
              className="input-field"
              value={quote.client.email}
              onChange={(e) => updateClient("email", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Phone
            </label>
            <input
              type="tel"
              className="input-field"
              value={quote.client.phone}
              onChange={(e) => updateClient("phone", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Project Summary */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Project Summary
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Description
            </label>
            <textarea
              className="input-field"
              rows={3}
              value={quote.projectSummary}
              onChange={(e) => updateField("projectSummary", e.target.value)}
              placeholder="Brief description of the project..."
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-medium text-gray-500">
                Scope of Work
              </label>
              <button onClick={addScopeItem} className="btn-outline text-xs">
                + Add Item
              </button>
            </div>
            <div className="space-y-2">
              {quote.scopeOfWork.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    className="input-field"
                    value={item}
                    onChange={(e) => updateScopeItem(i, e.target.value)}
                    placeholder="Scope item"
                  />
                  <button
                    onClick={() => removeScopeItem(i)}
                    className="text-gray-400 hover:text-red-500 transition-colors px-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Items */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm uppercase tracking-widest text-gold font-semibold">
            Quote Items
          </h3>
          <button onClick={addItem} className="btn-outline text-xs">
            + Add Item
          </button>
        </div>
        <div className="space-y-3">
          {quote.items.map((item, index) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-3 items-end bg-ivory/50 rounded-lg p-3"
            >
              <div className="col-span-8">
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
                  placeholder="Item description"
                />
              </div>
              <div className="col-span-3">
                {index === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Amount
                  </label>
                )}
                <input
                  type="number"
                  className="input-field text-right"
                  value={item.amount}
                  onChange={(e) =>
                    updateItem(
                      item.id,
                      "amount",
                      parseFloat(e.target.value) || 0
                    )
                  }
                  min={0}
                  step={0.01}
                />
              </div>
              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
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

      {/* Payment Schedule */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm uppercase tracking-widest text-gold font-semibold">
            Payment Schedule
          </h3>
          <button onClick={addPaymentTerm} className="btn-outline text-xs">
            + Add Term
          </button>
        </div>
        <div className="space-y-3">
          {quote.paymentSchedule.map((term, i) => (
            <div
              key={i}
              className="grid grid-cols-12 gap-3 items-end bg-ivory/50 rounded-lg p-3"
            >
              <div className="col-span-8">
                {i === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Label
                  </label>
                )}
                <input
                  type="text"
                  className="input-field"
                  value={term.label}
                  onChange={(e) =>
                    updatePaymentSchedule(i, "label", e.target.value)
                  }
                  placeholder="Payment milestone"
                />
              </div>
              <div className="col-span-3">
                {i === 0 && (
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    Percentage
                  </label>
                )}
                <div className="relative">
                  <input
                    type="number"
                    className="input-field text-right pr-8"
                    value={term.percentage}
                    onChange={(e) =>
                      updatePaymentSchedule(
                        i,
                        "percentage",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    min={0}
                    max={100}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    %
                  </span>
                </div>
              </div>
              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => removePaymentTerm(i)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Notes */}
      <section>
        <h3 className="text-sm uppercase tracking-widest text-gold font-semibold mb-4">
          Notes
        </h3>
        <textarea
          className="input-field"
          rows={3}
          value={quote.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="Thank you for considering ZAF BAT for your project."
        />
      </section>
    </div>
  );
}
