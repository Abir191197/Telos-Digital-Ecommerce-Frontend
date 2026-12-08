"use client";

import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, Printer } from "lucide-react";
import { Order } from "@/types/order.types";

interface InvoiceModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

const PAYMENT_METHOD_LABELS: Record<Order["paymentMethod"], string> = {
  cod: "Cash on Delivery",
  bkash: "bKash MFS",
  nagad: "Nagad MFS",
  upay: "Upay MFS",
  card: "Card / Online Payment",
};

function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatUniqueAddress(order: Order): string {
  const rawParts = [
    order.shippingAddress?.street,
    order.shippingAddress?.area,
    order.shippingAddress?.city,
  ]
    .flatMap((p) => (p || "").split(","))
    .map((p) => p.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const part of rawParts) {
    const key = part.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(part);
    }
  }

  const postalSuffix = order.shippingAddress?.postalCode
    ? ` - ${order.shippingAddress.postalCode.trim()}`
    : "";

  return `${deduped.join(", ")}${postalSuffix}`;
}

function buildPrintableInvoiceHtml(order: Order): string {
  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const addressText = formatUniqueAddress(order);
  const paymentLabel =
    PAYMENT_METHOD_LABELS[order.paymentMethod] ||
    order.paymentMethod.toUpperCase();
  const isPaid = order.paymentStatus === "paid";

  const rowsHtml = order.items
    .map(
      (item, idx) => `
      <tr>
        <td style="text-align:center;color:#71717a;width:36px;">${idx + 1}</td>
        <td>
          <div style="font-weight:600;color:#18181b;">${escapeHtml(item.productName)}</div>
          ${
            item.variantName
              ? `<div style="font-size:11px;color:#71717a;margin-top:2px;">Variant: ${escapeHtml(item.variantName)}</div>`
              : ""
          }
        </td>
        <td style="text-align:center;width:54px;">${item.quantity}</td>
        <td style="text-align:right;width:105px;">৳${item.unitPrice.toLocaleString()}</td>
        <td style="text-align:right;font-weight:600;color:#18181b;width:110px;">৳${item.subtotal.toLocaleString()}</td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Invoice-${escapeHtml(order.orderNumber)} | Telos Cart</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html, body {
      width: 100%;
      background: #ffffff;
      color: #18181b;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 12px;
      line-height: 1.5;
      font-variant-numeric: tabular-nums;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      width: 100%;
      max-width: 100%;
      padding: 15mm 16mm;
      background: #ffffff;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding-bottom: 18px;
      border-bottom: 1.5px solid #e4e4e7;
    }
    .brand {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #18181b;
    }
    .brand span {
      color: #d97706;
    }
    .company-sub {
      margin-top: 4px;
      font-size: 11px;
      color: #52525b;
    }
    .inv-meta {
      text-align: right;
    }
    .inv-title {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #18181b;
    }
    .inv-row {
      font-size: 11.5px;
      color: #52525b;
      margin-top: 3px;
    }
    .inv-row strong {
      color: #18181b;
      font-weight: 600;
    }
    .status-pill {
      display: inline-block;
      margin-top: 8px;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border: 1px solid ${isPaid ? "#a7f3d0" : "#fde68a"};
      background: ${isPaid ? "#ecfdf5" : "#fffbeb"};
      color: ${isPaid ? "#047857" : "#b45309"};
    }
    .info-box {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      margin-top: 18px;
      padding: 14px 16px;
      border: 1px solid #e4e4e7;
      border-radius: 8px;
      background: #fafafa;
    }
    .info-col {
      flex: 1;
    }
    .info-col.right {
      text-align: right;
    }
    .info-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #71717a;
      margin-bottom: 6px;
    }
    .info-name {
      font-size: 13px;
      font-weight: 700;
      color: #18181b;
      margin-bottom: 2px;
    }
    .info-line {
      font-size: 11.5px;
      color: #52525b;
    }
    .info-line strong {
      color: #18181b;
      font-weight: 600;
    }
    table.items {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }
    table.items th {
      background: #f4f4f5;
      color: #52525b;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 10px 10px;
      border-top: 1px solid #d4d4d8;
      border-bottom: 1px solid #d4d4d8;
      text-align: left;
    }
    table.items td {
      padding: 11px 10px;
      border-bottom: 1px solid #e4e4e7;
      font-size: 12px;
      color: #3f3f46;
      vertical-align: top;
    }
    table.items tr {
      page-break-inside: avoid;
    }
    .summary-wrap {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
      margin-top: 18px;
      page-break-inside: avoid;
    }
    .notes {
      flex: 1;
      max-width: 340px;
      font-size: 11px;
      color: #71717a;
      line-height: 1.55;
    }
    .notes .note-box {
      color: #3f3f46;
      margin-bottom: 6px;
    }
    .totals {
      width: 240px;
    }
    .tot-row {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
      font-size: 12px;
      color: #52525b;
    }
    .tot-row span.val {
      font-weight: 600;
      color: #18181b;
    }
    .tot-grand {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-top: 6px;
      padding-top: 8px;
      border-top: 2px solid #18181b;
      font-size: 14px;
      font-weight: 700;
      color: #18181b;
    }
    .footer {
      margin-top: 32px;
      padding-top: 12px;
      border-top: 1px solid #e4e4e7;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #71717a;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="brand">TELOS <span>CART</span></div>
        <div class="company-sub">Telos Digital Commerce Ltd.</div>
        <div class="company-sub">Dhaka, Bangladesh &bull; Helpline: +880 9612-888999</div>
      </div>
      <div class="inv-meta">
        <div class="inv-title">Tax Invoice</div>
        <div class="inv-row">Invoice No: <strong>#${escapeHtml(order.orderNumber)}</strong></div>
        <div class="inv-row">Order Date: <strong>${escapeHtml(formattedDate)}</strong></div>
        <span class="status-pill">${isPaid ? "Paid" : "Payment Due"}</span>
      </div>
    </div>

    <div class="info-box">
      <div class="info-col">
        <div class="info-label">Billed &amp; Shipped To</div>
        <div class="info-name">${escapeHtml(order.shippingAddress?.name)}</div>
        <div class="info-line">${escapeHtml(addressText)}</div>
        ${
          order.shippingAddress?.phone
            ? `<div class="info-line" style="margin-top:3px;">Phone: <strong>${escapeHtml(order.shippingAddress.phone)}</strong></div>`
            : ""
        }
      </div>
      <div class="info-col right">
        <div class="info-label">Payment &amp; Fulfillment</div>
        <div class="info-line">Payment: <strong>${escapeHtml(paymentLabel)}</strong></div>
        <div class="info-line">Courier: <strong>${escapeHtml(order.courierName || "Standard Delivery")}</strong></div>
        <div class="info-line">Tracking: <strong>${escapeHtml(order.trackingNumber || "Pending Dispatch")}</strong></div>
      </div>
    </div>

    <table class="items">
      <thead>
        <tr>
          <th style="text-align:center;width:36px;">#</th>
          <th>Item Description</th>
          <th style="text-align:center;width:54px;">Qty</th>
          <th style="text-align:right;width:105px;">Unit Price</th>
          <th style="text-align:right;width:110px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="summary-wrap">
      <div class="notes">
        ${
          order.deliveryNote
            ? `<div class="note-box"><strong>Delivery Note:</strong> ${escapeHtml(order.deliveryNote)}</div>`
            : ""
        }
        <div>7-day replacement warranty for manufacturing defects. Retain this invoice for service center claims.</div>
      </div>

      <div class="totals">
        <div class="tot-row">
          <span>Subtotal</span>
          <span class="val">৳${order.subtotal.toLocaleString()}</span>
        </div>
        <div class="tot-row">
          <span>Delivery Charge</span>
          <span class="val">${order.deliveryFee === 0 ? "Free" : `৳${order.deliveryFee.toLocaleString()}`}</span>
        </div>
        ${
          order.discount > 0
            ? `<div class="tot-row" style="color:#047857;">
                <span>Discount</span>
                <span class="val" style="color:#047857;">-৳${order.discount.toLocaleString()}</span>
              </div>`
            : ""
        }
        <div class="tot-grand">
          <span>Total</span>
          <span>৳${order.total.toLocaleString()}</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <span>Computer-generated tax invoice. No signature required.</span>
      <span>Ref: #${escapeHtml(order.orderNumber)}</span>
    </div>
  </div>
</body>
</html>`;
}

export function InvoiceModal({ order, isOpen, onClose }: InvoiceModalProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (iframeRef.current && iframeRef.current.parentNode) {
        iframeRef.current.parentNode.removeChild(iframeRef.current);
        iframeRef.current = null;
      }
    };
  }, []);

  if (!isOpen || !order || typeof document === "undefined") return null;

  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const addressText = formatUniqueAddress(order);

  const handlePrintPdf = () => {
    const html = buildPrintableInvoiceHtml(order);

    // Reuse or create an off-screen print iframe to guarantee clean A4 light-mode PDF output
    if (iframeRef.current && iframeRef.current.parentNode) {
      iframeRef.current.parentNode.removeChild(iframeRef.current);
    }

    const iframe = document.createElement("iframe");
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    iframeRef.current = iframe;

    const frameDoc = iframe.contentWindow?.document;
    if (!frameDoc) {
      window.print();
      return;
    }

    frameDoc.open();
    frameDoc.write(html);
    frameDoc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch {
        window.print();
      }
    }, 100);
  };

  return createPortal(
    <div
      id="invoice-print-portal"
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-card border-none shadow-2xl overflow-hidden print:max-w-none print:max-h-none print:rounded-none print:shadow-none print:bg-white print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls (Hidden in Print / PDF) */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 bg-card shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-foreground">
              Tax Invoice
            </span>
            <span className="font-mono text-xs font-semibold text-muted-foreground">
              #{order.orderNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold transition-colors active:scale-[0.98] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice preview"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable White Paper Sheet Preview */}
        <div className="overflow-y-auto p-3 sm:p-5 bg-muted/40 print:p-0 print:bg-white print:overflow-visible">
          <div
            id="invoice-sheet"
            className="bg-white text-zinc-900 rounded-xl shadow-sm p-6 sm:p-9 space-y-6 text-xs tabular-nums print:rounded-none print:shadow-none print:p-0"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-zinc-200">
              <div className="space-y-1">
                <div className="text-xl font-bold tracking-tight text-zinc-900">
                  TELOS <span className="text-amber-600">CART</span>
                </div>
                <p className="text-[11px] text-zinc-600">
                  Telos Digital Commerce Ltd.
                </p>
                <p className="text-[11px] text-zinc-500">
                  Dhaka, Bangladesh &bull; Helpline: +880 9612-888999
                </p>
              </div>

              <div className="sm:text-right space-y-1">
                <h2 className="text-base font-bold uppercase tracking-wider text-zinc-900">
                  Tax Invoice
                </h2>
                <div className="space-y-0.5 text-[11px] text-zinc-600">
                  <p>
                    <span className="text-zinc-500">Invoice No:</span>{" "}
                    <span className="font-semibold text-zinc-900">
                      #{order.orderNumber}
                    </span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Order Date:</span>{" "}
                    <span className="font-medium text-zinc-900">
                      {formattedDate}
                    </span>
                  </p>
                </div>
                <div className="pt-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                      order.paymentStatus === "paid"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-amber-50 text-amber-700 border-amber-200"
                    }`}
                  >
                    {order.paymentStatus === "paid" ? "Paid" : "Payment Due"}
                  </span>
                </div>
              </div>
            </div>

            {/* Billing & Dispatch Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-lg border border-zinc-200 bg-zinc-50">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Billed &amp; Shipped To
                </p>
                <p className="text-[13px] font-bold text-zinc-900">
                  {order.shippingAddress?.name}
                </p>
                <p className="text-[11.5px] text-zinc-600 leading-relaxed">
                  {addressText}
                </p>
                {order.shippingAddress?.phone && (
                  <p className="text-[11.5px] text-zinc-700 pt-0.5">
                    Phone:{" "}
                    <span className="font-semibold text-zinc-900">
                      {order.shippingAddress.phone}
                    </span>
                  </p>
                )}
              </div>

              <div className="space-y-1 sm:text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Payment &amp; Fulfillment
                </p>
                <div className="space-y-1 text-[11.5px] text-zinc-600">
                  <p>
                    <span className="text-zinc-500">Payment:</span>{" "}
                    <span className="font-semibold text-zinc-900">
                      {PAYMENT_METHOD_LABELS[order.paymentMethod] ||
                        order.paymentMethod.toUpperCase()}
                    </span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Courier:</span>{" "}
                    <span className="font-semibold text-zinc-900">
                      {order.courierName || "Standard Delivery"}
                    </span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Tracking:</span>{" "}
                    <span className="font-semibold text-zinc-900">
                      {order.trackingNumber || "Pending Dispatch"}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-100 text-[10px] font-bold uppercase tracking-wider text-zinc-600 border-y border-zinc-300">
                    <th className="py-2.5 px-3 text-center w-9">#</th>
                    <th className="py-2.5 px-3">Item Description</th>
                    <th className="py-2.5 px-3 text-center w-14">Qty</th>
                    <th className="py-2.5 px-3 text-right w-28">Unit Price</th>
                    <th className="py-2.5 px-3 text-right w-28">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {order.items.map((item, idx) => (
                    <tr key={item.id} className="text-[12px]">
                      <td className="py-3 px-3 text-center text-zinc-500 align-top">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <p className="font-semibold text-zinc-900">
                          {item.productName}
                        </p>
                        {item.variantName && (
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            Variant: {item.variantName}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center font-medium text-zinc-900 align-top">
                        {item.quantity}
                      </td>
                      <td className="py-3 px-3 text-right text-zinc-700 align-top">
                        ৳{item.unitPrice.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-right font-semibold text-zinc-900 align-top">
                        ৳{item.subtotal.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals & Order Note */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-5 pt-2">
              <div className="space-y-1.5 text-[11px] text-zinc-500 max-w-xs">
                {order.deliveryNote && (
                  <p className="text-zinc-700">
                    <span className="font-semibold text-zinc-900">
                      Delivery Note:
                    </span>{" "}
                    {order.deliveryNote}
                  </p>
                )}
                <p>
                  7-day replacement warranty for manufacturing defects. Retain
                  this invoice for service center claims.
                </p>
              </div>

              <div className="w-full sm:w-64 space-y-1.5 text-[12px]">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-900">
                    ৳{order.subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Delivery Charge</span>
                  <span className="font-semibold text-zinc-900">
                    {order.deliveryFee === 0
                      ? "Free"
                      : `৳${order.deliveryFee.toLocaleString()}`}
                  </span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="font-semibold">
                      -৳{order.discount.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 mt-1 border-t-2 border-zinc-900 text-sm font-bold text-zinc-900">
                  <span>Total</span>
                  <span>৳{order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Clean Footer */}
            <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-[10.5px] text-zinc-500">
              <span>Computer-generated tax invoice. No signature required.</span>
              <span>Ref: #{order.orderNumber}</span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
