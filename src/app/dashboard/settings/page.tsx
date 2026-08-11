'use client';

import { useState, useRef } from 'react';
import { useSubTrackStore, CURRENCY_SYMBOLS, ThemeMode } from '@/lib/store';
import { ThreeDCard } from '@/components/ui/three-d-card';
import { ModalCSVImport } from '@/components/ui/modal-csv-import';
import {
  Settings,
  User,
  Bell,
  CheckCircle2,
  Moon,
  Sun,
  Laptop,
  Save,
  Globe,
  Sparkles,
  Download,
  Upload,
  RotateCcw,
  Users,
  ShieldCheck,
  FileSpreadsheet
} from 'lucide-react';

export default function SettingsPage() {
  const {
    currency,
    setCurrency,
    themeMode,
    setThemeMode,
    formatAmount,
    exportDataBackup,
    importDataBackup,
    resetToDefaults,
    isLiveRatesFetched
  } = useSubTrackStore();

  const [name, setName] = useState('Akshay Jain');
  const [email, setEmail] = useState('akshay@subtrack.ai');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(false);
  const [warningThreshold, setWarningThreshold] = useState('5000');
  const [csvModalOpen, setCsvModalOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportBackup = () => {
    const jsonStr = exportDataBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subtrack_ai_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('JSON Backup downloaded successfully!');
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const success = importDataBackup(content);
          if (success) {
            triggerToast('Backup restored successfully!');
          } else {
            triggerToast('Failed to parse backup JSON file.');
          }
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 select-none">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-sky-400 text-black font-extrabold text-xs shadow-glow flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Preferences</span>
        </div>
        <h1 className="heading-font text-2xl sm:text-3xl font-extrabold text-white">
          Account & Preference Settings
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          Manage theme appearance (Dark, Light, System), currency conversion, live rates, data backups, and team roles.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center space-x-2 border border-emerald-500/30 shadow-glow animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>Settings saved successfully! Preferences updated.</span>
        </div>
      )}

      {/* Quick Action Bar (Bank Importer & Backup) */}
      <div className="p-4 rounded-3xl bg-[#09090B] border border-zinc-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setCsvModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-sky-400 text-black font-bold text-xs shadow-md hover:bg-sky-300 transition-all flex items-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Bank Statement / CSV Auto-Importer</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportBackup}
            className="px-3.5 py-2 rounded-xl bg-black border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Export Backup</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-xl bg-black border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white flex items-center space-x-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-400" />
            <span>Restore Backup</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              resetToDefaults();
              triggerToast('Reset to default sample data.');
            }}
            className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400 hover:bg-red-500/20"
            title="Reset to Defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* 3D Card 1: Theme Appearance (Dark, Light, System) */}
        <ThreeDCard glowColor="#F59E0B">
          <div className="p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                {themeMode === 'dark' ? <Moon className="w-5 h-5" /> : themeMode === 'light' ? <Sun className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="heading-font text-lg font-bold text-white">
                  Theme Appearance & Color Scheme
                </h2>
                <p className="text-xs text-zinc-400">Select your preferred color theme or sync with system preferences.</p>
              </div>
            </div>

            {/* 3-Way Segmented Switcher */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setThemeMode('dark')}
                className={`p-3 rounded-2xl border text-center transition-all flex items-center justify-center space-x-2 ${
                  themeMode === 'dark'
                    ? 'bg-sky-400 text-black border-sky-400 font-extrabold shadow-glow'
                    : 'bg-black border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-xs">Dark Mode 🌙</span>
              </button>

              <button
                type="button"
                onClick={() => setThemeMode('light')}
                className={`p-3 rounded-2xl border text-center transition-all flex items-center justify-center space-x-2 ${
                  themeMode === 'light'
                    ? 'bg-sky-400 text-black border-sky-400 font-extrabold shadow-glow'
                    : 'bg-black border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span className="text-xs">Light Mode ☀️</span>
              </button>

              <button
                type="button"
                onClick={() => setThemeMode('system')}
                className={`p-3 rounded-2xl border text-center transition-all flex items-center justify-center space-x-2 ${
                  themeMode === 'system'
                    ? 'bg-sky-400 text-black border-sky-400 font-extrabold shadow-glow'
                    : 'bg-black border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <Laptop className="w-4 h-4" />
                <span className="text-xs">System OS 💻</span>
              </button>
            </div>
          </div>
        </ThreeDCard>

        {/* 3D Card 2: Currency & Live API Rates */}
        <ThreeDCard glowColor="#38BDF8">
          <div className="p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="heading-font text-lg font-bold text-white">
                    Base Currency & Conversion Engine
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400">
                    {isLiveRatesFetched ? 'Live Exchange API Connected' : 'Fallback Rates Active'}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">
                  All subscription amounts convert to this currency dynamically across all views.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Select Base Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                >
                  <option value="INR">₹ INR - Indian Rupee</option>
                  <option value="USD">$ USD - US Dollar</option>
                  <option value="EUR">€ EUR - Euro</option>
                  <option value="GBP">£ GBP - British Pound</option>
                  <option value="JPY">¥ JPY - Japanese Yen</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-black border border-zinc-900 space-y-1">
                <div className="text-[11px] text-zinc-400 font-semibold">Live Rate Conversion Matrix Preview</div>
                <div className="text-2xl font-bold font-mono text-sky-400">
                  {formatAmount(1999, 'INR')}
                </div>
                <div className="text-[10px] text-zinc-500">Sample ChatGPT Plus monthly rate in {currency}</div>
              </div>
            </div>
          </div>
        </ThreeDCard>

        {/* 3D Card 3: Team Members & Role Permissions */}
        <ThreeDCard glowColor="#10B981">
          <div className="p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h2 className="heading-font text-lg font-bold text-white">
                  Team Workspaces & Role Permissions
                </h2>
                <p className="text-xs text-zinc-400">Manage user seats and access permissions for company subscriptions.</p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="p-3 rounded-2xl bg-black border border-zinc-900 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-sky-400 text-black flex items-center justify-center font-bold">AJ</div>
                  <div>
                    <div className="font-bold text-white">Akshay Jain (You)</div>
                    <div className="text-[10px] text-zinc-500">akshay@subtrack.ai</div>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-500/20 text-sky-400">
                  Workspace Owner
                </span>
              </div>
            </div>
          </div>
        </ThreeDCard>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl bg-sky-400 text-black font-bold text-sm shadow-xl hover:bg-sky-300 hover:shadow-glow transition-all hover:scale-105"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>

      </form>

      {/* CSV Importer Modal */}
      <ModalCSVImport
        isOpen={csvModalOpen}
        onClose={() => setCsvModalOpen(false)}
      />

    </div>
  );
}
