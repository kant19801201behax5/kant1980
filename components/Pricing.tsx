
import React, { useState } from 'react';
import { AppView, UserProfile } from '../types';

interface PricingProps {
  user: UserProfile;
  updateUser: (email: string, updates: Partial<UserProfile>) => void;
  setView: (view: AppView) => void;
}

export const Pricing: React.FC<PricingProps> = ({ user, updateUser, setView }) => {
  const [requestSent, setRequestSent] = useState(false);
  const [invoiceNum, setInvoiceNum] = useState('');
  const [showEnterprise, setShowEnterprise] = useState(false);

  // Pro plan: generates invoice number, sets pending status
  const handleProRequest = () => {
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
    setRequestSent(true);
    setTimeout(() => {
      setRequestSent(false);
      setView(AppView.PROFILE);
    }, 3500);
  };

  // Enterprise: separate flow — no invoice, show contact details
  const handleEnterpriseContact = () => {
    setShowEnterprise(true);
    setTimeout(() => setShowEnterprise(false), 6000);
  };

  // Legacy handler for bank wire section
  const handleBankRequest = () => handleProRequest();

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
      features: ["1,000 Documents / Month", "PDF · DWG · XLSX Processing", "Dedicated AI Oracle", "Excel & CSV Export", "Email Support 48h"],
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

      {showEnterprise && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm animate-in slide-in-from-top-8 px-4">
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-2xl border border-blue-500/30 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.8 13.8a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.71 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <p className="font-black uppercase text-xs tracking-widest text-blue-400">Enterprise Sales</p>
            </div>
            <p className="text-[10px] text-slate-300 leading-relaxed">
              Send a request to <span className="text-white font-bold">support@phoenix-ai.com</span> with your company name, expected monthly volume, and ERP system. We'll prepare a custom SLA contract within 24h.
            </p>
            <div className="bg-black/30 rounded-xl p-3 space-y-1">
              <p className="text-[9px] text-blue-400 font-black uppercase">Included in Enterprise SLA:</p>
              <p className="text-[9px] text-slate-400">· 99.9% uptime · Support response ≤ 4h · Dedicated manager</p>
            </div>
          </div>
        </div>
      )}

      {requestSent && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm animate-in slide-in-from-top-8 px-4">
           <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-2xl border border-orange-500/30 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-600 rounded-xl flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <p className="font-black uppercase text-xs tracking-widest text-orange-400">Invoice Generated</p>
              </div>
              <div className="bg-black/40 rounded-xl p-3">
                <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Your invoice number</p>
                <code className="text-xl font-black text-white font-mono">{invoiceNum}</code>
              </div>
              <p className="text-[9px] text-slate-400 leading-relaxed">
                Use this number as the payment reference. Account upgrades automatically after confirmation.
              </p>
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

      <section className="glass border border-white/10 rounded-[4rem] p-16 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
           <h4 className="text-3xl font-black text-white mb-4 uppercase tracking-tight italic">Bank Integration?</h4>
           <p className="text-slate-400 text-sm leading-relaxed font-medium">
             Our accounting department handles high-value SWIFT/SEPA transfers. Once you initiate a payment, please allow up to 4 hours for manual node verification.
           </p>
        </div>
        <button 
          onClick={handleBankRequest}
          className="bg-white text-slate-950 px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-2xl active:scale-95"
        >
          Request Bank Details
        </button>
      </section>
    </div>
  );
};
