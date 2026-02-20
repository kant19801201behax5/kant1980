
import React, { useState } from 'react';
import { AppView, UserProfile } from '../types';

interface PricingProps {
  user: UserProfile;
  updateUser: (email: string, updates: Partial<UserProfile>) => void;
  setView: (view: AppView) => void;
}

export const Pricing: React.FC<PricingProps> = ({ user, updateUser, setView }) => {
  const [invoiceNum, setInvoiceNum] = useState('');
  const [invoiceDone, setInvoiceDone] = useState(false);
  // confirmTier: which tier is being confirmed — null = no dialog open
  const [confirmTier, setConfirmTier] = useState<'Pro' | 'Enterprise' | null>(null);
  const [showBankInfo, setShowBankInfo] = useState(false);

  // Step 1 — user clicks "Request Pro Access" → show confirmation dialog
  const handleProRequest = () => setConfirmTier('Pro');
  const handleEnterpriseContact = () => setConfirmTier('Enterprise');

  // Step 2 — user confirms → generate invoice (Pro) or show contact (Enterprise)
  const handleConfirm = () => {
    if (confirmTier === 'Pro') {
      const year = new Date().getFullYear();
      const rand = Math.floor(10000 + Math.random() * 90000);
      const invoiceNumber = `INV-${year}-${rand}`;
      updateUser(user.email, {
        subscription: {
          ...user.subscription,
          paymentStatus: 'pending_verification',
          requestedTier: 'Pro',
          invoiceNumber
        }
      });
      setInvoiceNum(invoiceNumber);
      setInvoiceDone(true);
    } else if (confirmTier === 'Enterprise') {
      setShowBankInfo(true);
    }
    setConfirmTier(null);
  };

  const handleCancelConfirm = () => setConfirmTier(null);

  const tiers = [
    {
      name: "Starter",
      price: "$0",
      description: "Perfect for initial industrial validation and testing.",
      features: ["5 Free Neural Scans", "PDF & Image Processing", "Standard Verification", "Community Support"],
      button: user.subscription.tier === 'Free' ? "Current Plan" : "Downgrade",
      color: "slate",
      disabled: user.subscription.tier === 'Free',
      action: () => setView(AppView.DASHBOARD)
    },
    {
      name: "Professional",
      price: "$299",
      description: "The standard for logistics and engineering teams.",
      features: ["1,000 Documents / Month", "PDF · DWG · XLSX Processing", "AI Assistant + Web Search", "Excel & CSV Export", "Priority Support < 24h"],
      button: user.subscription.tier === 'Pro' ? "Current Plan" : "Request Pro Access",
      color: "orange",
      popular: true,
      disabled: user.subscription.tier === 'Pro',
      action: handleProRequest
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Full supply chain integration for large industrial operations.",
      features: [
        "Unlimited Volume",
        "Native 1C / ERP Connectors",
        "On-Prem Security Mode",
        "SLA: 99.9% uptime guarantee",
        "SLA: Support response ≤ 4h",
        "Dedicated Account Manager",
        "Custom Billing & Contracts"
      ],
      button: "Contact Sales",
      color: "blue",
      disabled: false,
      action: handleEnterpriseContact
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 uppercase italic">Institutional <span className="text-orange-500">Billing.</span></h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">Secure B2B settlement options. We provide formal invoicing for tax-compliant industrial procurement.</p>
      </div>

      {/* ── Confirmation dialog ── */}
      {confirmTier && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/90 backdrop-blur-md px-4">
          <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${confirmTier === 'Pro' ? 'bg-orange-600/20 text-orange-400' : 'bg-blue-600/20 text-blue-400'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-tight">
                  {confirmTier === 'Pro' ? 'Confirm Pro Access Request' : 'Contact Enterprise Sales'}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {confirmTier === 'Pro'
                    ? 'This will generate a formal invoice (INV-XXXX) for the Pro plan at $299/month. Use the invoice number as the wire transfer reference.'
                    : 'This will show our Enterprise contact details. Our team will prepare a custom SLA contract within 24 hours of your email.'}
                </p>
              </div>
            </div>
            {confirmTier === 'Pro' && (
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Plan details</p>
                <p className="text-sm font-black text-white">Professional · $299 / month</p>
                <p className="text-[10px] text-slate-400">1,000 documents · Excel/CSV export · Priority support &lt; 24h</p>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={handleCancelConfirm}
                className="flex-1 py-3.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-white/10 hover:text-white transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className={`flex-1 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white transition-all ${confirmTier === 'Pro' ? 'bg-orange-600 hover:bg-orange-500' : 'bg-blue-600 hover:bg-blue-500'}`}
              >
                {confirmTier === 'Pro' ? 'Generate Invoice' : 'Show Contact'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Enterprise contact info (after confirm) ── */}
      {confirmTier === null && invoiceDone === false && showBankInfo && (
        <div className="mb-10 p-8 bg-blue-600/5 border border-blue-500/20 rounded-3xl space-y-3 max-w-2xl mx-auto">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Enterprise Sales Contact</p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Email <span className="text-white font-bold">support@phoenix-ai.com</span> with your company name, expected monthly volume, and ERP system.<br/>
            We'll prepare a custom SLA contract within 24h.
          </p>
          <div className="p-3 bg-black/30 rounded-xl">
            <p className="text-[9px] text-blue-400 font-black uppercase">Enterprise SLA includes: 99.9% uptime · Response ≤ 4h · Dedicated AM</p>
          </div>
          <button onClick={() => setShowBankInfo(false)} className="text-[9px] font-black text-slate-600 uppercase hover:text-slate-400 transition-all">Dismiss</button>
        </div>
      )}

      {/* ── Pro invoice generated ── */}
      {invoiceDone && (
        <div className="mb-10 p-8 bg-orange-600/5 border border-orange-500/20 rounded-3xl max-w-2xl mx-auto space-y-5 animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600/20 rounded-xl flex items-center justify-center text-orange-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <p className="font-black text-orange-400 text-sm uppercase tracking-widest">Invoice Generated</p>
          </div>
          <div className="p-4 bg-black/30 rounded-2xl">
            <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Invoice reference number</p>
            <code className="text-2xl font-black text-white font-mono">{invoiceNum}</code>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Include this number as the <strong>payment reference</strong> in your wire/SWIFT transfer.<br/>
            Your account will upgrade to Pro automatically within 1 business hour of payment confirmation.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setView(AppView.PROFILE)}
              className="flex-1 py-3.5 bg-white text-slate-950 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              View My Account →
            </button>
            <button
              onClick={() => setInvoiceDone(false)}
              className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-slate-400 uppercase hover:text-white transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        {tiers.map((tier, i) => (
          <div key={i} className={`glass border rounded-[3rem] p-12 flex flex-col relative transition-all hover:scale-[1.03] ${tier.popular ? 'border-orange-500/50 shadow-2xl shadow-orange-600/10 scale-105 z-10' : 'border-white/10'}`}>
            {tier.popular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-8 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Best Value</div>
            )}
            <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">{tier.name}</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-6xl font-black text-white">{tier.price}</span>
              {tier.price !== "Custom" && <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">/ month</span>}
            </div>
            <p className="text-sm text-slate-500 mb-10 leading-relaxed font-medium">{tier.description}</p>
            
            <div className="space-y-5 mb-12 flex-grow">
              {tier.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={tier.color === 'orange' ? '#f97316' : '#64748b'} strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
                  <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => !tier.disabled && tier.action()}
              className={`w-full py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-95 ${
                tier.color === 'orange' ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-2xl shadow-orange-600/30' :
                tier.color === 'blue'   ? 'bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30' :
                'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              } ${tier.disabled ? 'opacity-50 cursor-default' : ''}`}
            >
              {tier.button}
            </button>
          </div>
        ))}
      </div>

      <section className="glass border border-white/10 rounded-[4rem] p-12 md:p-16 space-y-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="max-w-xl">
            <h4 className="text-3xl font-black text-white mb-4 uppercase tracking-tight italic">Payment Methods</h4>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              We accept bank wire (SWIFT/SEPA), Upwork contracts, and local transfers. After selecting a plan above, use your invoice number as the payment reference.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto shrink-0">
            {[
              { label: 'SWIFT / SEPA', icon: '🏦', desc: 'International wire' },
              { label: 'Upwork', icon: '💼', desc: 'Contract escrow' },
              { label: 'Local Transfer', icon: '🇺🇦', desc: 'UAH / USD invoice' },
            ].map(m => (
              <div key={m.label} className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl text-center">
                <p className="text-2xl mb-2">{m.icon}</p>
                <p className="text-[10px] font-black text-white uppercase tracking-widest">{m.label}</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase mt-1">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Processing time</p>
          <p className="text-[11px] text-slate-300 mt-1">Bank confirmations typically processed within <strong className="text-white">1–4 business hours</strong>. Your account upgrades automatically once payment is verified.</p>
        </div>
      </section>
    </div>
  );
};
