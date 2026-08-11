'use client';

import { useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Subscription } from '@/lib/types/subscription';
import { X, Sparkles, Upload, FileText, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface ModalCSVImportProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ModalCSVImport({ isOpen, onClose }: ModalCSVImportProps) {
  const { importSubscriptionsBatch, currency } = useSubTrackStore();
  const [rawText, setRawText] = useState('');
  const [parsedResults, setParsedResults] = useState<any[]>([]);
  const [isImported, setIsImported] = useState(false);

  if (!isOpen) return null;

  const SAMPLE_PASTE = `2026-08-01 CHATGPT SUBSCRIPTION SAN FRANCISCO US $20.00
2026-08-02 FIGMA INC MONTHLY TIER $45.00
2026-07-28 AWS EMEA CLOUD RECURRING $142.50
2026-08-03 NETFLIX.COM DIRECT DEBIT $22.99
2026-07-30 MIDJOURNEY PRO PLAN $60.00
2026-07-15 SPOTIFY FAMILY RECURRING $19.99`;

  const parseTransactionText = (text: string) => {
    const lines = text.split('\n');
    const detected: any[] = [];

    const saasMap = [
      { key: 'chatgpt', name: 'ChatGPT Plus', cat: 'cat-5', catName: 'AI & Machine Learning', defaultAmount: 1999 },
      { key: 'figma', name: 'Figma Organization', cat: 'cat-4', catName: 'Design & Creative', defaultAmount: 3750 },
      { key: 'aws', name: 'AWS Cloud Services', cat: 'cat-3', catName: 'Cloud & Infrastructure', defaultAmount: 11800 },
      { key: 'netflix', name: 'Netflix Premium 4K', cat: 'cat-2', catName: 'Entertainment & Streaming', defaultAmount: 649 },
      { key: 'midjourney', name: 'Midjourney Pro', cat: 'cat-5', catName: 'AI & Machine Learning', defaultAmount: 4999 },
      { key: 'spotify', name: 'Spotify Family', cat: 'cat-2', catName: 'Entertainment & Streaming', defaultAmount: 179 },
      { key: 'notion', name: 'Notion AI Workspace', cat: 'cat-6', catName: 'Docs & Wikis', defaultAmount: 1499 },
      { key: 'vercel', name: 'Vercel Pro Team', cat: 'cat-3', catName: 'Cloud & Infrastructure', defaultAmount: 1650 },
      { key: 'github', name: 'GitHub Enterprise', cat: 'cat-1', catName: 'Software & Tools', defaultAmount: 21000 },
      { key: 'slack', name: 'Slack Business Pro', cat: 'cat-6', catName: 'Productivity & Office', defaultAmount: 999 },
      { key: 'cursor', name: 'Cursor AI Editor', cat: 'cat-5', catName: 'AI & Machine Learning', defaultAmount: 1650 },
    ];

    lines.forEach(line => {
      const lower = line.toLowerCase();
      saasMap.forEach(brand => {
        if (lower.includes(brand.key) && !detected.some(d => d.name === brand.name)) {
          // Attempt to extract dollar/rupee amount using regex
          const amountMatch = line.match(/(?:[\$₹€£]\s*|INR\s*|USD\s*)?(\d+(?:\.\d{1,2})?)/i);
          const amt = amountMatch ? parseFloat(amountMatch[1]) : brand.defaultAmount;

          detected.push({
            name: brand.name,
            amount: amt || brand.defaultAmount,
            currency: currency,
            billingCycle: 'MONTHLY',
            startDate: new Date().toISOString().split('T')[0],
            nextPaymentDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'ACTIVE',
            autoRenew: true,
            notes: 'Auto-detected from bank statement CSV import',
            tags: ['BankImport', brand.catName],
            categoryId: brand.cat,
            categoryName: brand.catName,
            paymentMethodId: 'pm-1',
            reminderDays: [7, 1],
          });
        }
      });
    });

    setParsedResults(detected);
  };

  const handleImportAll = () => {
    if (parsedResults.length > 0) {
      importSubscriptionsBatch(parsedResults);
      setIsImported(true);
      setTimeout(() => {
        setIsImported(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      
      <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-[#09090B] border border-zinc-800 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400">
            <Upload className="w-4 h-4" />
            <span>Bank Statement & CSV Auto-Importer</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isImported ? (
          <div className="p-8 rounded-2xl bg-emerald-500/20 text-emerald-400 text-center space-y-2 border border-emerald-500/30">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" />
            <div className="text-base font-bold">Import Successful!</div>
            <p className="text-xs text-zinc-300">Added {parsedResults.length} recurring subscriptions to your portfolio.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-zinc-300">
              Paste your raw credit card statement or CSV text below. Our AI regex engine automatically identifies recurring SaaS vendors and recurring charge amounts.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-zinc-400">Statement Text / CSV Data</span>
                <button
                  onClick={() => {
                    setRawText(SAMPLE_PASTE);
                    parseTransactionText(SAMPLE_PASTE);
                  }}
                  className="text-sky-400 hover:underline font-semibold"
                >
                  Fill Sample Bank Data
                </button>
              </div>

              <textarea
                rows={5}
                value={rawText}
                onChange={(e) => {
                  setRawText(e.target.value);
                  parseTransactionText(e.target.value);
                }}
                placeholder="Paste bank transactions here..."
                className="w-full p-3 rounded-2xl bg-black border border-zinc-800 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Parsed Preview List */}
            {parsedResults.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-emerald-400">
                  ✓ Identified {parsedResults.length} Subscriptions:
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                  {parsedResults.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-black border border-zinc-800 flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{item.name} ({item.categoryName})</span>
                      <span className="font-mono font-bold text-sky-400">{item.currency} {item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-zinc-900 text-zinc-400 text-xs font-bold hover:text-white"
              >
                Cancel
              </button>
              <button
                disabled={parsedResults.length === 0}
                onClick={handleImportAll}
                className="px-6 py-2.5 rounded-xl bg-sky-400 text-black font-bold text-xs hover:bg-sky-300 transition-all disabled:opacity-50 flex items-center space-x-2"
              >
                <span>Import {parsedResults.length} Subscriptions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
