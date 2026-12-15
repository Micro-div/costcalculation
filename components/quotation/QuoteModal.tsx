"use client";

import { useEffect, useRef, useState } from "react";
import { formatCurrency, roundMoney } from "@/lib";
import { CONTINGENCY_RATE } from "@/lib/pricing";
import { useModalA11y } from "@/lib/useModalA11y";
import type { EstimateItem, EstimateResult } from "@/types";
import { Icon } from "@/components/common/Icon";

interface QuoteModalProps {
  estimate: EstimateResult;
  items: EstimateItem[];
  onChange: (items: EstimateItem[]) => void;
  onClose: () => void;
  notify: (message: string) => void;
  onSaveDraft: (businessName: string, customerName: string) => void;
  isEditingDraft?: boolean;
}

export function QuoteModal({
  estimate,
  items,
  onChange,
  onClose,
  notify,
  onSaveDraft,
  isEditingDraft = false,
}: QuoteModalProps) {
  const [businessName, setBusinessName] = useState("Your Company");
  const [customerName, setCustomerName] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  // Quote number and issue date are generated when the editor opens (never
  // hardcoded). A saved share id keeps the number stable for the same estimate.
  const [quoteMeta] = useState(() => {
    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const suffix = estimate.shareId
      ? estimate.shareId.slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase();
    return {
      number: `QC-${dateStamp}-${suffix}`,
      issued: now.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }),
    };
  });

  useModalA11y(dialogRef, onClose);

  // `afterprint` fires when the browser's print dialog closes, so the print
  // styles are removed exactly then instead of after a guessed delay.
  useEffect(() => {
    const cleanup = () => document.body.classList.remove("printing-quote");
    window.addEventListener("afterprint", cleanup);
    return () => {
      window.removeEventListener("afterprint", cleanup);
      cleanup();
    };
  }, []);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0,
  );
  const contingency = roundMoney(subtotal * CONTINGENCY_RATE);
  const taxes = roundMoney(
    (subtotal + contingency) * estimate.location.taxRate,
  );
  const total = subtotal + contingency + taxes;

  const updateItem = (
    index: number,
    field: "quantity" | "rate",
    value: string,
  ) => {
    const numericValue = Math.max(0, Number(value) || 0);
    onChange(
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: numericValue } : item,
      ),
    );
  };

  const printQuote = () => {
    document.body.classList.add("printing-quote");
    window.print();
  };

  return (
    <div className="quote-print-shell fixed inset-0 z-[100] overflow-y-auto bg-[#17151c]/60 p-3 sm:p-6">
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="quote-document mx-auto my-3 max-w-5xl overflow-hidden rounded-2xl border border-[#e6e4eb] bg-white shadow-xl outline-none"
        role="dialog"
        aria-modal="true"
        aria-label="Editable project quotation"
      >
        <div className="no-print flex items-center justify-between border-b border-[#e6e4eb] px-5 py-4 sm:px-7">
          <div>
            <p className="font-semibold text-[#17151c]">Quotation editor</p>
            <p className="mt-0.5 text-xs text-[#67626f]">
              Edit any line item before downloading.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#dcd9e3] text-[#4d4857] transition-colors hover:bg-[#f5f3f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6754e7]"
            aria-label="Close quotation editor"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="p-5 sm:p-9">
          <div className="flex flex-col gap-7 border-b border-[#e6e4eb] pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#17151c]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#17151c] text-white">
                  <Icon name="layers" className="h-4 w-4" />
                </span>
                <span className="text-lg font-bold tracking-[-0.03em]">
                  {businessName || "CostCalc quote"}
                </span>
              </div>
              <h2 className="mt-5 max-w-xl text-2xl font-bold tracking-[-0.04em] text-[#17151c] sm:text-3xl">
                {estimate.projectTitle}
              </h2>
              <p className="mt-2 text-sm text-[#67626f]">
                Prepared for {customerName || "your client"}
              </p>
            </div>
            <div className="rounded-xl bg-[#f7f6fa] px-5 py-4 text-sm sm:min-w-48">
              <p className="font-semibold text-[#1c1a22]">
                Quotation {quoteMeta.number}
              </p>
              <p className="mt-1 text-[#67626f]">
                Issued {quoteMeta.issued} · Valid for 30 days
              </p>
              <span
                className={`badge mt-3 uppercase tracking-[0.1em] ${
                  isEditingDraft
                    ? "bg-[#fef3e2] text-[#9a6510]"
                    : "bg-[#e8f6ef] text-[#187a55]"
                }`}
              >
                {isEditingDraft ? "Draft" : "Estimate"}
              </span>
            </div>
          </div>

          <div className="grid gap-4 py-6 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#3d3947]">
              From
              <input
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                className="field mt-2 font-semibold"
              />
            </label>
            <label className="block text-sm font-medium text-[#3d3947]">
              Prepared for
              <input
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Client or company name"
                className="field mt-2 font-semibold"
              />
            </label>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#e6e4eb]">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead className="bg-[#f8f7fa] text-xs uppercase tracking-[0.1em] text-[#67626f]">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Description</th>
                  <th className="w-28 px-3 py-3.5 font-bold">Qty</th>
                  <th className="w-40 px-3 py-3.5 font-bold">Rate</th>
                  <th className="w-32 px-4 py-3.5 text-right font-bold">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceaeff0]">
                {items.map((item, index) => (
                  <tr key={`${item.name}-${index}`}>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-[#1c1a22]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#7b7682]">
                        {item.detail}
                      </p>
                    </td>
                    <td className="px-3 py-4">
                      <input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(index, "quantity", event.target.value)
                        }
                        className="field px-2.5 py-2 text-right font-medium"
                        aria-label={`${item.name} quantity`}
                      />
                    </td>
                    <td className="px-3 py-4">
                      <input
                        type="number"
                        min="0"
                        value={item.rate}
                        onChange={(event) =>
                          updateItem(index, "rate", event.target.value)
                        }
                        className="field px-2.5 py-2 text-right font-medium"
                        aria-label={`${item.name} rate`}
                      />
                    </td>
                    <td className="px-4 py-4 text-right font-bold text-[#1c1a22]">
                      {formatCurrency(
                        item.quantity * item.rate,
                        estimate.location,
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 ml-auto max-w-sm">
            <div className="flex items-center justify-between border-b border-[#eceaeff0] py-3 text-sm text-[#67626f]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2e2a36]">
                {formatCurrency(subtotal, estimate.location)}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#eceaeff0] py-3 text-sm text-[#67626f]">
              <span>Contingency ({Math.round(CONTINGENCY_RATE * 100)}%)</span>
              <span className="font-semibold text-[#2e2a36]">
                {formatCurrency(contingency, estimate.location)}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#eceaeff0] py-3 text-sm text-[#67626f]">
              <span>Taxes & fees</span>
              <span className="font-semibold text-[#2e2a36]">
                {formatCurrency(taxes, estimate.location)}
              </span>
            </div>
            <div className="flex items-center justify-between py-5">
              <span className="font-bold text-[#17151c]">Total</span>
              <span className="text-2xl font-bold tracking-[-0.04em] text-[#17151c]">
                {formatCurrency(total, estimate.location)}
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-[#f8f7fa] p-5 text-xs leading-5 text-[#67626f]">
            This quotation is valid for 30 days. Final pricing may change after
            a detailed review or professional inspection. A 50% deposit may be
            required to begin work.
          </div>
        </div>

        <div className="no-print flex flex-col-reverse gap-3 border-t border-[#e6e4eb] bg-[#faf9fc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-xs text-[#67626f]">
            You can edit quantities and rates before downloading.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                onSaveDraft(businessName, customerName);
                onClose();
              }}
              className="btn btn-secondary flex-1 sm:flex-none"
            >
              {isEditingDraft ? "Save estimate" : "Save draft"}
            </button>
            <button
              type="button"
              onClick={printQuote}
              className="btn btn-primary flex-1 sm:flex-none"
            >
              <Icon name="download" className="h-4 w-4" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
