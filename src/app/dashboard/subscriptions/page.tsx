'use client';

import { useState, useRef } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Subscription } from '@/lib/types/subscription';
import { ModalAddSubscription } from '@/components/ui/modal-add-subscription';
import { ThreeDSubscriptionInspector } from '@/components/ui/three-d-subscription-inspector';
import { SubscriptionLogo } from '@/components/ui/subscription-logo';
import { ScrollReveal } from '@/lib/ui-hooks';
import {
  Search,
  Plus,
  LayoutGrid,
  List,
  Trash2,
  Edit,
  Eye,
  Sparkles,
  GitMerge,
  CheckCircle2,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────
type SubStatus = 'ACTIVE' | 'PAUSED' | 'ARCHIVED';

// ─── Drag-bucket configuration ───────────────────────────────────────────────
const BUCKETS: {
  status: SubStatus;
  label: string;
  color: string;
  border: string;
  badge: string;
  text: string;
}[] = [
  {
    status: 'ACTIVE',
    label: 'Active',
    color: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    text: 'text-emerald-400',
  },
  {
    status: 'PAUSED',
    label: 'Paused',
    color: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    badge: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    text: 'text-amber-400',
  },
  {
    status: 'ARCHIVED',
    label: 'Archived',
    color: 'bg-zinc-800/40',
    border: 'border-zinc-700/40',
    badge: 'bg-zinc-800 text-zinc-400 border border-zinc-700',
    text: 'text-zinc-400',
  },
];

export default function SubscriptionsPage() {
  const {
    subscriptions,
    deleteSubscription,
    togglePauseStatus,
    archiveSubscription,
    mergeDuplicateSubscriptions,
    formatAmount,
    currency,
  } = useSubTrackStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<Subscription | undefined>(undefined);
  const [inspectingSub, setInspectingSub] = useState<Subscription | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // ── Drag-bucket state ──
  const [showBuckets, setShowBuckets] = useState(true);
  const [dragOverBucket, setDragOverBucket] = useState<SubStatus | null>(null);
  const draggingId = useRef<string | null>(null);

  // ─── Filter logic ──────────────────────────────────────────────────────────
  const filteredSubs = subscriptions.filter((sub) => {
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.categoryName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.notes?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'ALL' || sub.categoryId === categoryFilter;
    const matchesStatus = statusFilter === 'ALL' || sub.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const handleEdit = (sub: Subscription) => {
    setEditingSub(sub);
    setAddModalOpen(true);
  };

  const handleMergeDuplicates = () => {
    const count = mergeDuplicateSubscriptions();
    if (count > 0) {
      showToast(`Successfully merged ${count} duplicate subscription(s)! Renewal dates updated to furthest limit.`);
    } else {
      showToast('No duplicate subscriptions found. Your portfolio is already de-duplicated!');
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // ─── Drag-bucket handlers ──────────────────────────────────────────────────
  const handleDragStart = (e: React.DragEvent, id: string) => {
    draggingId.current = id;
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, status: SubStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverBucket(status);
  };

  const handleDragLeave = () => {
    setDragOverBucket(null);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: SubStatus) => {
    e.preventDefault();
    setDragOverBucket(null);
    const id = draggingId.current;
    if (!id) return;
    draggingId.current = null;

    const sub = subscriptions.find((s) => s.id === id);
    if (!sub || sub.status === targetStatus) return;

    if (targetStatus === 'ARCHIVED') {
      archiveSubscription(id);
      showToast(`"${sub.name}" moved to Archived.`);
    } else if (targetStatus === 'PAUSED') {
      if (sub.status !== 'PAUSED') {
        togglePauseStatus(id);
        showToast(`"${sub.name}" paused.`);
      }
    } else if (targetStatus === 'ACTIVE') {
      if (sub.status === 'PAUSED') {
        togglePauseStatus(id);
        showToast(`"${sub.name}" reactivated.`);
      }
    }
  };

  const handleDragEnd = () => {
    draggingId.current = null;
    setDragOverBucket(null);
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 select-none pb-12">

      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-sky-400 text-black font-extrabold text-xs shadow-glow flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Subscriptions Dashboard</span>
          </div>
          <h1 className="heading-font text-2xl sm:text-3xl font-extrabold text-white">
            Subscriptions Directory ({filteredSubs.length})
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Click any card to inspect details. Drag chips into status buckets to change status instantly.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {/* Buckets toggle */}
          <button
            onClick={() => setShowBuckets((v) => !v)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-xs hover:border-sky-400 hover:text-sky-400 transition-all shadow-md"
            title="Toggle status buckets"
          >
            <Layers className="w-4 h-4" />
            <span>{showBuckets ? 'Hide' : 'Show'} Buckets</span>
            {showBuckets ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          <button
            onClick={handleMergeDuplicates}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-sky-400 font-bold text-xs hover:border-sky-400 hover:text-white transition-all shadow-md"
            title="Consolidate duplicate subscriptions into single entries"
          >
            <GitMerge className="w-4 h-4" />
            <span>Merge Duplicates</span>
          </button>

          <button
            onClick={() => {
              setEditingSub(undefined);
              setAddModalOpen(true);
            }}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-sky-400 text-black font-bold text-xs shadow-lg hover:bg-sky-300 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>New Subscription</span>
          </button>
        </div>
      </div>

      {/* ── Drag-and-Drop Status Buckets ─────────────────────────────────── */}
      {showBuckets && (
        <ScrollReveal direction="up" delay={50}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BUCKETS.map((bucket) => {
              const bucketSubs = subscriptions.filter((s) => s.status === bucket.status);
              const isOver = dragOverBucket === bucket.status;
              return (
                <div
                  key={bucket.status}
                  onDragOver={(e) => handleDragOver(e, bucket.status)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, bucket.status)}
                  className={`rounded-3xl border-2 border-dashed p-4 transition-all duration-200 ${bucket.color} ${
                    isOver
                      ? `${bucket.border} scale-[1.01] brightness-125`
                      : 'border-zinc-800'
                  }`}
                >
                  {/* Bucket Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${bucket.badge}`}>
                      {bucket.label}
                    </span>
                    <span className={`text-xs font-mono font-bold ${bucket.text}`}>
                      {bucketSubs.length} sub{bucketSubs.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Empty drop-zone hint */}
                  {bucketSubs.length === 0 && (
                    <p className="text-zinc-600 text-[11px] text-center py-4 italic">
                      Drop a subscription here
                    </p>
                  )}

                  {/* Chips */}
                  <div className="flex flex-col gap-2">
                    {bucketSubs.map((sub) => (
                      <div
                        key={sub.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, sub.id)}
                        onDragEnd={handleDragEnd}
                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-black/60 border border-zinc-800 cursor-grab active:cursor-grabbing hover:border-zinc-600 transition-all duration-150"
                        title="Drag to change status"
                      >
                        <div className="flex items-center space-x-2 min-w-0">
                          <SubscriptionLogo src={sub.logoUrl} name={sub.name} size={24} color={sub.categoryColor} />
                          <span className="text-xs font-semibold text-white truncate max-w-[100px]">
                            {sub.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-zinc-300 shrink-0 ml-2">
                          {formatAmount(sub.amount, sub.currency)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      )}

      {/* Search & Filter Toolbar */}
      <div className="p-4 rounded-3xl bg-[#09090B] border border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-sky-400" />
          <input
            type="text"
            placeholder="Search subscriptions by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black border border-zinc-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Filters & View Toggle */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-black border border-zinc-800 text-xs text-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            <option value="ALL">All Categories</option>
            <option value="cat-1">Software &amp; Tools</option>
            <option value="cat-2">Entertainment &amp; Streaming</option>
            <option value="cat-3">Cloud &amp; Infrastructure</option>
            <option value="cat-4">Design &amp; Creative</option>
            <option value="cat-5">AI &amp; Machine Learning</option>
            <option value="cat-6">Productivity &amp; Office</option>
          </select>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-black border border-zinc-800 text-xs text-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PAUSED">Paused</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex p-1 rounded-xl bg-black border border-zinc-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'grid' ? 'bg-sky-400 text-black' : 'text-zinc-400'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'table' ? 'bg-sky-400 text-black' : 'text-zinc-400'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* ── Grid View ──────────────────────────────────────────────────────── */}
      {viewMode === 'grid' ? (
        <ScrollReveal direction="up" delay={80}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubs.map((sub) => (
              <div
                key={sub.id}
                className="relative rounded-3xl border border-zinc-800 overflow-hidden hover:border-sky-500/40 transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 cursor-pointer group"
                style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}
                onClick={() => setInspectingSub(sub)}
              >
                <div className="p-6 space-y-4 flex flex-col justify-between h-full">

                  {/* Top Row */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <SubscriptionLogo src={sub.logoUrl} name={sub.name} size={44} color={sub.categoryColor} />
                      <div>
                        <h3 className="font-bold text-sm text-white truncate max-w-[140px]">{sub.name}</h3>
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold bg-zinc-900 text-zinc-300 mt-0.5">
                          {sub.categoryName}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge & Inspect Button */}
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          sub.status === 'ACTIVE'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : sub.status === 'PAUSED'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {sub.status}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectingSub(sub);
                        }}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-sky-400 hover:bg-zinc-900 transition-colors"
                        title="Inspect Card"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Price Row */}
                  <div className="p-3 rounded-2xl bg-black border border-zinc-900 flex items-baseline justify-between">
                    <span className="text-xs text-zinc-400 font-medium">Billing Amount</span>
                    <div className="text-right">
                      <span className="font-mono font-extrabold text-base text-white">
                        {formatAmount(sub.amount, sub.currency)}
                      </span>
                      <span className="text-[10px] text-zinc-400 ml-1">/{sub.billingCycle.toLowerCase()}</span>
                    </div>
                  </div>

                  {/* Footer Details */}
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-900">
                    <div>Next: <strong className="text-zinc-200">{sub.nextPaymentDate}</strong></div>
                    <div className="text-sky-400 font-bold group-hover:underline">Inspect →</div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      ) : (
        /* ── Table View (flat, no 3D) ─────────────────────────────────── */
        <div className="rounded-3xl bg-[#09090B] border border-zinc-900 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-black border-b border-zinc-800 text-zinc-400 uppercase tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Subscription</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Amount ({currency})</th>
                <th className="px-6 py-4">Next Payment Limit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredSubs.map((sub) => (
                <tr key={sub.id} className="hover:bg-zinc-900/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-white flex items-center space-x-3">
                    <img src={sub.logoUrl} alt={sub.name} className="w-7 h-7 object-contain" />
                    <span>{sub.name}</span>
                  </td>
                  <td className="px-6 py-4 text-zinc-300">{sub.categoryName}</td>
                  <td className="px-6 py-4 font-mono font-bold text-white">
                    {formatAmount(sub.amount, sub.currency)}{' '}
                    <span className="text-[10px] text-zinc-400">/{sub.billingCycle.toLowerCase()}</span>
                  </td>
                  <td className="px-6 py-4 text-zinc-300 font-mono font-semibold">{sub.nextPaymentDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        sub.status === 'ACTIVE'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : sub.status === 'PAUSED'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => setInspectingSub(sub)} className="p-1.5 rounded-lg text-zinc-400 hover:text-sky-400">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleEdit(sub)} className="p-1.5 rounded-lg text-zinc-400 hover:text-white">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteSubscription(sub.id)} className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Subscription Inspector Modal */}
      <ThreeDSubscriptionInspector
        subscription={inspectingSub}
        onClose={() => setInspectingSub(null)}
        onEdit={(sub) => {
          setInspectingSub(null);
          handleEdit(sub);
        }}
      />

      {/* Add / Edit Subscription Modal */}
      <ModalAddSubscription
        isOpen={addModalOpen}
        onClose={() => {
          setAddModalOpen(false);
          setEditingSub(undefined);
        }}
        editSub={editingSub}
      />

    </div>
  );
}
