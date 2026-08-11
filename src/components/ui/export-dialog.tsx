'use client';

import { useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Download, FileText, FileSpreadsheet, Code, X, Check } from 'lucide-react';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportDialog({ isOpen, onClose }: ExportDialogProps) {
  const { subscriptions } = useSubTrackStore();
  const [downloadedFormat, setDownloadedFormat] = useState<string | null>(null);

  if (!isOpen) return null;

  const exportCSV = () => {
    const headers = ['Name', 'Amount', 'Currency', 'Billing Cycle', 'Next Payment Date', 'Category', 'Status', 'Auto Renew'];
    const rows = subscriptions.map(s => [
      `"${s.name}"`,
      s.amount,
      s.currency,
      s.billingCycle,
      s.nextPaymentDate.split('T')[0],
      `"${s.categoryName || ''}"`,
      s.status,
      s.autoRenew ? 'Yes' : 'No',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `subtrack_ai_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadedFormat('CSV');
    setTimeout(() => setDownloadedFormat(null), 2500);
  };

  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(subscriptions, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `subtrack_ai_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadedFormat('JSON');
    setTimeout(() => setDownloadedFormat(null), 2500);
  };

  const printStatement = () => {
    window.print();
    setDownloadedFormat('PDF Statement');
    setTimeout(() => setDownloadedFormat(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-brand-bg dark:bg-brand-darkCard rounded-3xl shadow-2xl border border-brand-accent/30 dark:border-slate-700 p-6 space-y-6">
        
        <div className="flex items-center justify-between border-b border-brand-accent/20 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-brand-accent/20 text-brand-accent dark:text-brand-skyBlue">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="heading-font text-lg font-bold text-brand-text dark:text-slate-100">
              Export Subscription Telemetry
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-brand-text/50 hover:text-brand-text">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-brand-text/70 dark:text-slate-300">
          Download your normalized subscription data for accounting, tax filings, or team audit records.
        </p>

        {downloadedFormat && (
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center space-x-2">
            <Check className="w-4 h-4" />
            <span>Exported successfully as {downloadedFormat}!</span>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={exportCSV}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-brand-secondary/30 dark:bg-slate-800 border border-brand-accent/20 dark:border-slate-700 hover:border-brand-accent transition-all text-left group"
          >
            <div className="flex items-center space-x-3">
              <FileSpreadsheet className="w-5 h-5 text-emerald-500" />
              <div>
                <div className="text-sm font-bold text-brand-text dark:text-slate-100">Comma Separated (CSV)</div>
                <div className="text-[11px] text-brand-text/60 dark:text-slate-400">Compatible with Excel, Google Sheets, & Numbers</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-brand-text/40 group-hover:text-brand-text transition-colors" />
          </button>

          <button
            onClick={exportJSON}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-brand-secondary/30 dark:bg-slate-800 border border-brand-accent/20 dark:border-slate-700 hover:border-brand-accent transition-all text-left group"
          >
            <div className="flex items-center space-x-3">
              <Code className="w-5 h-5 text-brand-accent dark:text-brand-skyBlue" />
              <div>
                <div className="text-sm font-bold text-brand-text dark:text-slate-100">Structured Data (JSON)</div>
                <div className="text-[11px] text-brand-text/60 dark:text-slate-400">Full API schema dump for developers</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-brand-text/40 group-hover:text-brand-text transition-colors" />
          </button>

          <button
            onClick={printStatement}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-brand-secondary/30 dark:bg-slate-800 border border-brand-accent/20 dark:border-slate-700 hover:border-brand-accent transition-all text-left group"
          >
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-amber-500" />
              <div>
                <div className="text-sm font-bold text-brand-text dark:text-slate-100">Printable Statement (PDF)</div>
                <div className="text-[11px] text-brand-text/60 dark:text-slate-400">Formatted summary for expense reporting</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-brand-text/40 group-hover:text-brand-text transition-colors" />
          </button>
        </div>

        <div className="pt-2 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-brand-text/60 dark:text-slate-400 hover:bg-brand-secondary/40"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
