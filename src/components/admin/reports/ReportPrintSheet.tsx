"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { Printer, X } from "lucide-react";

interface ReportPrintSheetProps {
  title: string;
  dateRangeText: string;
  generatedAt: string;
  summaryMetrics: { label: string; value: string | number }[];
  tableHeaders: string[];
  tableRows: (string | number)[][];
  isOpen: boolean;
  onClose: () => void;
}

function escapeHtml(value: string | number | null | undefined): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildPrintableReportHtml({
  title,
  dateRangeText,
  generatedAt,
  summaryMetrics,
  tableHeaders,
  tableRows,
}: Omit<ReportPrintSheetProps, "isOpen" | "onClose">): string {
  const safeTitle = escapeHtml(title);
  const metricsHtml = summaryMetrics
    .map(
      (met) => `
      <div class="metric">
        <div class="metric-label">${escapeHtml(met.label)}</div>
        <div class="metric-val">${escapeHtml(met.value)}</div>
      </div>`
    )
    .join("");

  const headersHtml = tableHeaders
    .map((th) => `<th>${escapeHtml(th)}</th>`)
    .join("");

  const rowsHtml =
    tableRows.length === 0
      ? `<tr><td colspan="${tableHeaders.length}" style="text-align:center;padding:24px;color:#71717a;">No records found for the selected period.</td></tr>`
      : tableRows
          .map(
            (row) =>
              `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
          )
          .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle} | Telos Cart</title>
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
      font-size: 11px;
      line-height: 1.45;
      font-variant-numeric: tabular-nums;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      width: 100%;
      padding: 15mm 16mm;
      background: #ffffff;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding-bottom: 14px;
      border-bottom: 1.5px solid #e4e4e7;
    }
    .brand {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #18181b;
    }
    .brand span {
      color: #d97706;
    }
    .sub {
      font-size: 10.5px;
      color: #52525b;
      margin-top: 2px;
    }
    .meta {
      text-align: right;
    }
    .report-title {
      font-size: 15px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #18181b;
    }
    .meta-line {
      font-size: 10.5px;
      color: #52525b;
      margin-top: 2px;
    }
    .meta-line strong {
      color: #18181b;
      font-weight: 600;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      margin-top: 16px;
      padding: 12px;
      border: 1px solid #e4e4e7;
      border-radius: 8px;
      background: #fafafa;
      page-break-inside: avoid;
    }
    .metric {
      text-align: center;
    }
    .metric-label {
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #71717a;
    }
    .metric-val {
      font-size: 14px;
      font-weight: 700;
      color: #18181b;
      margin-top: 3px;
    }
    table.report {
      width: 100%;
      border-collapse: collapse;
      margin-top: 16px;
    }
    table.report th {
      background: #f4f4f5;
      color: #52525b;
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 8px 9px;
      border-top: 1px solid #d4d4d8;
      border-bottom: 1px solid #d4d4d8;
      text-align: left;
    }
    table.report td {
      padding: 8px 9px;
      border-bottom: 1px solid #e4e4e7;
      font-size: 11px;
      color: #27272a;
      vertical-align: top;
    }
    table.report tr {
      page-break-inside: avoid;
    }
    .footer {
      margin-top: 24px;
      padding-top: 10px;
      border-top: 1px solid #e4e4e7;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #71717a;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="brand">TELOS <span>CART</span></div>
        <div class="sub">Telos Digital Commerce Operations</div>
        <div class="sub">Dhaka, Bangladesh &bull; https://www.teloscart.website/</div>
      </div>
      <div class="meta">
        <div class="report-title">${safeTitle}</div>
        <div class="meta-line"><strong>Period:</strong> ${escapeHtml(dateRangeText)}</div>
        <div class="meta-line"><strong>Generated:</strong> ${escapeHtml(generatedAt)}</div>
        <div class="meta-line"><strong>Authority:</strong> Super Administrator</div>
      </div>
    </div>

    <div class="metrics">
      ${metricsHtml}
    </div>

    <table class="report">
      <thead>
        <tr>${headersHtml}</tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="footer">
      <span>TelosCart Automated Executive Reporting System &mdash; Confidential</span>
      <span>Total Records: ${tableRows.length}</span>
    </div>
  </div>
</body>
</html>`;
}

export function ReportPrintSheet({
  title,
  dateRangeText,
  generatedAt,
  summaryMetrics,
  tableHeaders,
  tableRows,
  isOpen,
  onClose,
}: ReportPrintSheetProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const handlePrintPdf = useCallback(() => {
    const html = buildPrintableReportHtml({
      title,
      dateRangeText,
      generatedAt,
      summaryMetrics,
      tableHeaders,
      tableRows,
    });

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
  }, [title, dateRangeText, generatedAt, summaryMetrics, tableHeaders, tableRows]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      handlePrintPdf();
    }, 250);
    return () => clearTimeout(timer);
  }, [isOpen, handlePrintPdf]);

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* Clean White Paper Report Preview */}
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-card border-none shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 bg-card shrink-0">
          <span className="font-mono text-xs font-semibold uppercase text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg">
            Official TelosCart Report Print
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold transition-colors cursor-pointer active:scale-[0.98]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report preview"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-3 sm:p-5 bg-muted/40">
          <div className="bg-white text-zinc-900 rounded-xl shadow-sm p-6 sm:p-8 space-y-6 text-xs tabular-nums">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-zinc-200 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold tracking-tight text-zinc-900">
                    TELOS <span className="text-amber-600">CART</span>
                  </span>
                </div>
                <p className="text-zinc-600 text-[11px] mt-1">
                  Telos Digital E-Commerce Operations
                </p>
                <p className="text-zinc-500 text-[11px]">
                  Dhaka, Bangladesh &bull; https://www.teloscart.website/
                </p>
              </div>

              <div className="sm:text-right space-y-0.5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
                  {title}
                </h2>
                <p className="text-[11px] text-zinc-600">
                  <span className="font-semibold text-zinc-900">Period:</span>{" "}
                  {dateRangeText}
                </p>
                <p className="text-[11px] text-zinc-600">
                  <span className="font-semibold text-zinc-900">
                    Generated:
                  </span>{" "}
                  {generatedAt}
                </p>
                <p className="text-[11px] text-zinc-600">
                  <span className="font-semibold text-zinc-900">
                    Authority:
                  </span>{" "}
                  Super Administrator
                </p>
              </div>
            </div>

            {/* Executive Summary Metrics Box */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-lg bg-zinc-50 border border-zinc-200">
              {summaryMetrics.map((met, i) => (
                <div key={i} className="text-center">
                  <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                    {met.label}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-zinc-900 mt-0.5">
                    {met.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="bg-zinc-100 text-zinc-600 font-bold uppercase text-[9.5px] tracking-wider border-b border-zinc-300">
                    {tableHeaders.map((th, i) => (
                      <th key={i} className="py-2.5 px-3">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {tableRows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={tableHeaders.length}
                        className="py-8 text-center text-zinc-500"
                      >
                        No records found for the selected period.
                      </td>
                    </tr>
                  ) : (
                    tableRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="py-2 px-3 text-zinc-800">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer Note */}
            <div className="border-t border-zinc-200 pt-3 flex justify-between items-center text-[10px] text-zinc-500">
              <p>TelosCart Automated Executive Reporting System &mdash; Confidential</p>
              <p>Total Records: {tableRows.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
