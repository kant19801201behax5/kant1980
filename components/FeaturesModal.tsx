
import React, { useState, useEffect } from 'react';

interface FeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CHECK = (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-green-500 shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
);
const CROSS = (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-700 shrink-0"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
const CROWN = (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="inline"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);

// ── How It Works content ─────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
    ),
    color: 'text-orange-500 bg-orange-600/10',
    title: 'Upload & Scan',
    desc: 'Upload a document (PDF, JPG, PNG, WEBP — up to 10 MB). Our AI reads the file and extracts all structured data automatically. Each scan uses 1 credit.',
    steps: ['Drop or click to select a file', 'Choose document type below', 'AI processes in ~2–5 seconds'],
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
    ),
    color: 'text-blue-400 bg-blue-600/10',
    title: 'Three Document Modes',
    desc: 'Choose the mode that matches your document before uploading. This tells the AI what to look for.',
    steps: [
      'Invoice — vendor, line items, SKUs, totals, currency',
      'Blueprint — components, part numbers, dimensions, materials',
      'Reconciliation — rows, values, discrepancies between datasets',
    ],
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
    ),
    color: 'text-purple-400 bg-purple-600/10',
    title: 'AI Assistant',
    desc: 'After scanning, an AI chat panel appears. Ask questions about the extracted data — totals, items, discrepancies, comparisons.',
    steps: [
      '"What is the total VAT amount?"',
      '"List all items above $500"',
      'Enable Web Search to look up real-time prices',
    ],
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
    ),
    color: 'text-green-400 bg-green-600/10',
    title: 'Export & Sync',
    desc: 'Download your extracted data in the format your workflow requires. Higher plans unlock more export options.',
    steps: [
      'PDF Report — formatted printout (all plans)',
      'Excel / CSV — spreadsheet (Pro & Enterprise)',
      '1C / ERP XML — direct ERP integration (Enterprise)',
    ],
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ),
    color: 'text-slate-300 bg-white/5',
    title: 'My Account',
    desc: 'Track your credit balance, view full document history filtered by type, manage your subscription, and download past results.',
    steps: ['Credits progress bar with remaining count', 'History: filter by Invoice / Blueprint / Reconciliation', 'Billing panel with invoice number when upgrading'],
  },
];

// ── Plan comparison data ─────────────────────────────────────────────────────

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    badge: null,
    border: 'border-white/10',
    header: 'bg-white/5',
    cta: 'Current Plan',
    ctaStyle: 'bg-white/5 text-slate-400 cursor-default',
  },
  {
    name: 'Pro',
    price: '$299',
    period: 'per month',
    badge: 'Most Popular',
    border: 'border-orange-500/40',
    header: 'bg-orange-600/10',
    cta: 'Get Pro',
    ctaStyle: 'bg-orange-600 text-white hover:bg-orange-500',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'quote',
    badge: 'Full Power',
    border: 'border-blue-500/30',
    header: 'bg-blue-600/10',
    cta: 'Contact Sales',
    ctaStyle: 'bg-blue-600 text-white hover:bg-blue-500',
  },
];

interface PlanFeature {
  label: string;
  free: React.ReactNode;
  pro: React.ReactNode;
  enterprise: React.ReactNode;
}

const PLAN_FEATURES: PlanFeature[] = [
  { label: 'Monthly scan credits',   free: '5',        pro: '1,000',     enterprise: 'Unlimited' },
  { label: 'Document modes',         free: 'All 3',    pro: 'All 3',     enterprise: 'All 3' },
  { label: 'AI Assistant',           free: CHECK,      pro: CHECK,       enterprise: CHECK },
  { label: 'PDF report export',      free: CHECK,      pro: CHECK,       enterprise: CHECK },
  { label: 'Excel / CSV export',     free: CROSS,      pro: CHECK,       enterprise: CHECK },
  { label: '1C / ERP XML export',    free: CROSS,      pro: CROSS,       enterprise: CHECK },
  { label: 'Web Search (AI)',        free: CROSS,      pro: CHECK,       enterprise: CHECK },
  { label: 'Document history',       free: '7 days',   pro: 'Unlimited', enterprise: 'Unlimited' },
  { label: 'API access',             free: CROSS,      pro: CHECK,       enterprise: CHECK },
  { label: 'Uptime SLA',            free: '—',        pro: '99.5%',     enterprise: '99.9%' },
  { label: 'Support response',       free: 'Email 72h', pro: 'Priority < 24h', enterprise: 'Dedicated < 4h' },
  { label: 'Dedicated account mgr',  free: CROSS,      pro: CROSS,       enterprise: CHECK },
];

// ─────────────────────────────────────────────────────────────────────────────

export const FeaturesModal: React.FC<FeaturesModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'how' | 'plans'>('how');

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [isOpen, onClose]);

  // Reset tab when reopened
  useEffect(() => { if (isOpen) setTab('how'); }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-slate-950/90 backdrop-blur-md overflow-y-auto py-8 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-10 pt-10 pb-6 border-b border-white/5">
          <div>
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Feature Guide</h2>
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mt-1">
              What Phoenix AI does · What each plan includes
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            aria-label="Close guide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-10 pt-6 pb-0">
          {([
            { key: 'how',   label: 'How It Works' },
            { key: 'plans', label: 'Plans & What\'s Included' },
          ] as const).map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                tab === t.key
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Tab: How It Works ── */}
        {tab === 'how' && (
          <div className="px-10 py-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {FEATURES.map((f, i) => (
              <div key={i} className="p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-white/10 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${f.color}`}>
                    {f.icon}
                  </div>
                  <h3 className="text-sm font-black text-white uppercase tracking-tight">{f.title}</h3>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-4">{f.desc}</p>
                <ul className="space-y-1.5">
                  {f.steps.map((s, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-orange-500 font-black text-[10px] mt-0.5 shrink-0">{j + 1}.</span>
                      <span className="text-[11px] text-slate-500 font-medium">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Quick-start callout */}
            <div className="md:col-span-2 p-6 bg-orange-600/5 border border-orange-500/20 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center shrink-0 text-orange-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              </div>
              <div>
                <p className="text-sm font-black text-white uppercase">Quick Start — Free Tier</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  No registration required. You get <span className="text-orange-400 font-black">5 free scans</span> — go to Dashboard, upload a document, and see the AI work in seconds. No credit card needed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Tab: Plans ── */}
        {tab === 'plans' && (
          <div className="px-6 md:px-10 py-8 space-y-6">

            {/* Plan header cards */}
            <div className="grid grid-cols-3 gap-4">
              {PLANS.map(plan => (
                <div key={plan.name} className={`p-5 rounded-2xl border ${plan.border} ${plan.header} text-center`}>
                  {plan.badge && (
                    <span className="inline-block px-3 py-0.5 bg-orange-600/20 border border-orange-500/30 rounded-full text-[8px] font-black text-orange-400 uppercase tracking-widest mb-2">
                      {CROWN} {plan.badge}
                    </span>
                  )}
                  <p className="text-base font-black text-white uppercase mb-1">{plan.name}</p>
                  <p className="text-2xl font-black text-white">{plan.price}</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{plan.period}</p>
                </div>
              ))}
            </div>

            {/* Feature rows */}
            <div className="border border-white/5 rounded-2xl overflow-hidden">
              {PLAN_FEATURES.map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-4 gap-2 px-5 py-3.5 items-center ${i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'} ${i < PLAN_FEATURES.length - 1 ? 'border-b border-white/5' : ''}`}
                >
                  <span className="text-[11px] font-bold text-slate-400 col-span-1">{row.label}</span>
                  {([row.free, row.pro, row.enterprise] as React.ReactNode[]).map((val, j) => (
                    <div key={j} className="flex items-center justify-center text-[11px] font-black text-white">
                      {typeof val === 'string' ? (
                        <span className={val === 'Unlimited' ? 'text-green-400' : val === '—' ? 'text-slate-700' : 'text-slate-200'}>
                          {val}
                        </span>
                      ) : val}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Payment info note */}
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Payment & Activation</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                We accept <span className="text-white font-bold">bank wire transfer, SWIFT, SEPA, and Upwork</span>.
                Upgrade from the <span className="text-orange-400 font-bold">Pricing</span> page — a formal invoice is generated instantly.
                Your plan activates as soon as payment is confirmed by our team (typically within 1 business hour).
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-10 py-6 border-t border-white/5 flex items-center justify-between">
          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
            support@phoenix-ai.com · phoenix-ai.com
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
          >
            Got it — Close
          </button>
        </div>
      </div>
    </div>
  );
};
