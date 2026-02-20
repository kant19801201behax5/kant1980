
import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { AppView, UserProfile, ExtractionResult, ProcessingMode } from '../types';

interface ProfileProps {
  user: UserProfile;
  setView: (view: AppView) => void;
}

// File type config per processing mode
const DOC_CONFIG: Record<ProcessingMode, { label: string; format: string; bg: string; text: string; icon: React.ReactNode }> = {
  [ProcessingMode.INVOICE]: {
    label: 'Invoice',
    format: 'PDF',
    bg: 'bg-orange-600/10',
    text: 'text-orange-400',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    )
  },
  [ProcessingMode.BLUEPRINT]: {
    label: 'Blueprint',
    format: 'DWG / PDF',
    bg: 'bg-blue-600/10',
    text: 'text-blue-400',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
        <line x1="13" y1="13" x2="17" y2="13"/>
        <line x1="13" y1="17" x2="15" y2="17"/>
      </svg>
    )
  },
  [ProcessingMode.RECONCILIATION]: {
    label: 'Reconciliation',
    format: 'XLSX / CSV',
    bg: 'bg-green-600/10',
    text: 'text-green-400',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <line x1="3" y1="9" x2="21" y2="9"/>
        <line x1="3" y1="15" x2="21" y2="15"/>
        <line x1="9" y1="3" x2="9" y2="21"/>
        <line x1="15" y1="3" x2="15" y2="21"/>
      </svg>
    )
  }
};

const CreditsBar: React.FC<{ used: number; limit: number }> = ({ used, limit }) => {
  const pct = limit > 0 ? Math.min((used / limit) * 100, 100) : 0;
  const color = pct < 50 ? 'bg-green-500' : pct < 80 ? 'bg-orange-500' : 'bg-red-500';
  const remaining = limit - used;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Scan Credits</span>
        <span className={`text-[10px] font-black uppercase ${pct >= 80 ? 'text-red-400' : 'text-slate-400'}`}>
          {used.toLocaleString()} / {limit.toLocaleString()}
        </span>
      </div>
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="flex justify-between items-center">
        <span className={`text-[10px] font-bold ${pct >= 80 ? 'text-red-400' : 'text-green-400'}`}>
          {remaining.toLocaleString()} remaining
        </span>
        <span className="text-[10px] text-slate-600 font-bold">{pct.toFixed(0)}% used</span>
      </div>
    </div>
  );
};

const HistoryCard: React.FC<{ op: ExtractionResult; onDownload: (op: ExtractionResult) => void }> = ({ op, onDownload }) => {
  const mode = op.metadata.mode;
  const cfg = DOC_CONFIG[mode] || DOC_CONFIG[ProcessingMode.INVOICE];
  return (
    <div className="group p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/5 hover:border-white/10 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: icon + info */}
        <div className="flex items-center gap-4 min-w-0">
          <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${cfg.bg} ${cfg.text}`}>
            {cfg.icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <p className="font-black text-white text-sm uppercase tracking-tight truncate">{op.client}</p>
              <span className={`shrink-0 px-2 py-0.5 rounded-full text-[8px] font-black uppercase border ${cfg.bg} ${cfg.text} border-current/20`}>
                {cfg.format}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              {op.date} · {cfg.label}
            </p>
          </div>
        </div>

        {/* Right: amount + credits + actions */}
        <div className="flex items-center gap-6 shrink-0">
          <div className="text-right hidden sm:block">
            <p className="text-lg font-black text-white italic">${op.total_sum.toLocaleString()}</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase">1 credit used</p>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
            <span className="text-[9px] font-black text-green-500 uppercase hidden sm:inline">Verified</span>
          </div>
          <button
            title="Download PDF report"
            onClick={() => onDownload(op)}
            className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-orange-600/30 hover:text-orange-400 transition-all active:scale-90"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" x2="12" y1="15" y2="3"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

type FilterMode = 'all' | ProcessingMode;

const downloadHistoryItem = (op: ExtractionResult) => {
  const doc = new jsPDF() as any;
  // Header
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 297, 'F');
  doc.setTextColor(249, 115, 22); // orange
  doc.text('PHOENIX AI', 14, 20);
  doc.setFontSize(11);
  doc.setTextColor(200, 200, 200);
  doc.text(`Document Report — ${op.doc_type}`, 14, 30);
  doc.setFontSize(10);
  doc.text(`Client: ${op.client}`, 14, 42);
  doc.text(`Date processed: ${op.date}`, 14, 50);
  doc.text(`Total value: $${op.total_sum.toLocaleString()}`, 14, 58);
  doc.text(`Mode: ${op.metadata.mode.toUpperCase()}`, 14, 66);
  doc.text(`Processing time: ${op.metadata.processingTimeMs}ms`, 14, 74);

  if (op.items && op.items.length > 0) {
    doc.autoTable({
      startY: 85,
      head: [['Nomenclature', 'Article/SKU', 'Qty', 'Unit', 'Price']],
      body: op.items.map(item => [
        item.name,
        item.article,
        String(item.qty),
        item.unit,
        `$${item.price.toFixed(2)}`
      ]),
      styles: { fontSize: 9, cellPadding: 4 },
      headStyles: { fillColor: [249, 115, 22], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [30, 41, 59] },
      theme: 'striped'
    });
  } else {
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('No line items captured for this document.', 14, 90);
  }

  // Footer
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('Generated by Phoenix AI · phoenix-ai.com · Document data is not stored after processing', 14, 285);

  doc.save(`PHX_${op.client.replace(/\s+/g, '_')}_${op.date}.pdf`);
};

export const Profile: React.FC<ProfileProps> = ({ user, setView }) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(user.subscription.billingCycle);

  const totalSpend = user.history.reduce((sum, op) => sum + (op.total_sum || 0), 0);
  const docCount = user.history.length;

  const filtered = filter === 'all' ? user.history : user.history.filter(op => op.metadata.mode === filter);

  const tierColors: Record<string, string> = {
    Free:       'bg-slate-700/50 text-slate-300 border-slate-600/30',
    Pro:        'bg-orange-600/20 text-orange-400 border-orange-500/30',
    Enterprise: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
  };

  const isPending = user.subscription.paymentStatus === 'pending_verification';
  const isVerified = user.subscription.paymentStatus === 'verified';

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-8">

      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-orange-800 rounded-[1.5rem] flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-orange-600/20 shrink-0">
            {user.email[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">{user.company}</h1>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">{user.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Account ID:</span>
              <code className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono text-orange-400">{user.id}</code>
            </div>
          </div>
        </div>

        {/* Status badge */}
        <div className={`flex items-center gap-2 px-5 py-3 rounded-2xl border text-sm font-black uppercase tracking-widest ${
          isVerified ? 'bg-green-500/10 border-green-500/20 text-green-400' :
          isPending  ? 'bg-orange-500/10 border-orange-500/20 text-orange-400 animate-pulse' :
                       'bg-slate-800 border-white/5 text-slate-500'
        }`}>
          <span className={`w-2 h-2 rounded-full ${isVerified ? 'bg-green-500' : isPending ? 'bg-orange-400' : 'bg-slate-600'}`}></span>
          {isVerified ? 'Account Active' : isPending ? 'Payment Pending' : 'Free Tier'}
        </div>
      </div>

      {/* ── 4 stat cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Credits */}
        <div className="md:col-span-2 glass border border-white/10 rounded-2xl p-6">
          <CreditsBar used={user.creditsUsed} limit={user.creditsLimit} />
        </div>
        {/* Plan */}
        <div className="glass border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Current Plan</p>
          <div className="space-y-1">
            <span className={`inline-flex px-3 py-1 rounded-full border text-sm font-black uppercase ${tierColors[user.subscription.tier]}`}>
              {user.subscription.tier}
            </span>
            {isPending && (
              <p className="text-[9px] text-orange-400 font-bold uppercase animate-pulse">
                ↑ Upgrade Pending
              </p>
            )}
          </div>
        </div>
        {/* Docs processed */}
        <div className="glass border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Docs Processed</p>
          <div>
            <p className="text-3xl font-black text-white">{docCount}</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase">
              Total: <span className="text-white">${totalSpend.toLocaleString()}</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Main area ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left: Billing */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass border border-orange-500/20 rounded-[2rem] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 rounded-full blur-3xl pointer-events-none"></div>
            <h3 className="text-base font-black text-white uppercase mb-6 italic tracking-tight">Billing &amp; Plan</h3>

            <div className="space-y-4">
              {/* Current tier */}
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Active Tier</p>
                <p className="text-2xl font-black text-white uppercase italic">{user.subscription.tier}</p>
              </div>

              {/* Pending invoice box */}
              {isPending && user.subscription.invoiceNumber && (
                <div className="p-4 bg-orange-600/10 border border-orange-500/20 rounded-xl space-y-2">
                  <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest">Invoice Generated</p>
                  <code className="block text-lg font-black text-white font-mono">{user.subscription.invoiceNumber}</code>
                  <p className="text-[9px] text-orange-300/70 leading-relaxed">
                    Transfer payment with this number in the reference field. Access activates automatically once confirmed.
                  </p>
                </div>
              )}

              {isPending && !user.subscription.invoiceNumber && (
                <div className="p-4 bg-orange-600/10 border border-orange-500/20 rounded-xl">
                  <p className="text-[9px] text-orange-400 font-bold uppercase leading-relaxed">
                    Payment request received. Our team will generate your invoice within 1 business hour.
                  </p>
                </div>
              )}

              {/* Billing cycle */}
              <div className="flex items-center justify-between p-3 bg-slate-950/50 rounded-xl border border-white/5">
                <span className="text-[10px] font-black text-slate-400 uppercase">Billing</span>
                <div className="flex bg-white/5 p-1 rounded-lg">
                  {(['monthly', 'yearly'] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => setBillingCycle(c)}
                      className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase transition-all ${billingCycle === c ? 'bg-orange-600 text-white' : 'text-slate-500'}`}
                    >
                      {c === 'yearly' ? 'Yearly −20%' : 'Monthly'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Next payment */}
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-black text-slate-500 uppercase">Next Renewal</span>
                <span className="text-[10px] font-black text-slate-300">{user.subscription.nextPaymentDate}</span>
              </div>

              <button
                onClick={() => setView(AppView.PRICING)}
                className="w-full py-4 bg-white text-slate-950 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-lg active:scale-95"
              >
                {user.subscription.tier === 'Free' ? 'Upgrade Plan' : 'Manage Subscription'}
              </button>
            </div>
          </div>

          {/* Payment method */}
          <div className="glass border border-white/5 rounded-[2rem] p-8">
            <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">Payment Method</h3>
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="w-10 h-7 bg-slate-800 rounded border border-white/10 flex items-center justify-center">
                <span className="text-[7px] font-black italic text-slate-400">BANK</span>
              </div>
              <div>
                <p className="text-xs font-black text-slate-300 uppercase">Wire / SEPA Transfer</p>
                <p className="text-[9px] text-slate-600 font-bold uppercase">Formal Invoice Policy</p>
              </div>
            </div>
            <p className="text-[8px] text-slate-600 uppercase font-bold mt-3 text-center tracking-widest">
              Upwork · Bank Wire · SWIFT
            </p>
          </div>
        </div>

        {/* Right: Document history */}
        <div className="lg:col-span-8">
          <div className="glass border border-white/10 rounded-[2rem] p-8 min-h-[500px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tight">Document History</h3>

              {/* Filter tabs */}
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/5">
                {([
                  { value: 'all', label: 'All' },
                  { value: ProcessingMode.INVOICE, label: 'Invoice' },
                  { value: ProcessingMode.BLUEPRINT, label: 'Blueprint' },
                  { value: ProcessingMode.RECONCILIATION, label: 'Reconciliation' },
                ] as { value: FilterMode; label: string }[]).map(f => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${filter === f.value ? 'bg-orange-600 text-white' : 'text-slate-500 hover:text-white'}`}
                  >
                    {f.label}
                    {f.value !== 'all' && (
                      <span className="ml-1 opacity-60">
                        {user.history.filter(op => op.metadata.mode === f.value).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-700">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                  </svg>
                </div>
                <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest">No documents yet</p>
                <button
                  onClick={() => setView(AppView.DASHBOARD)}
                  className="mt-2 px-6 py-3 bg-orange-600/10 border border-orange-500/20 rounded-xl text-orange-400 text-[10px] font-black uppercase tracking-widest hover:bg-orange-600/20 transition-all"
                >
                  Scan First Document
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map(op => (
                  <HistoryCard key={op.id} op={op} onDownload={downloadHistoryItem} />
                ))}
              </div>
            )}

            {docCount > 0 && (
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <p className="text-[10px] text-slate-600 font-black uppercase">
                  {filtered.length} of {docCount} documents · {filtered.length} credits shown
                </p>
                <button className="px-4 py-2 bg-white/5 rounded-lg text-[9px] font-black text-slate-500 uppercase hover:text-white transition-all border border-white/5 hover:border-white/10">
                  Export Archive
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
