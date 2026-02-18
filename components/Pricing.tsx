
import React from 'react';
import { AppView } from '../types';

interface PricingProps {
  setView: (view: AppView) => void;
}

export const Pricing: React.FC<PricingProps> = ({ setView }) => {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      description: "Ideal for verifying small industrial batches.",
      features: ["10 Free Neural Scans", "Standard Verification", "Manual Data Sync", "Standard Support"],
      button: "Claim Credits",
      color: "slate"
    },
    {
      name: "Professional",
      price: "$299",
      description: "Engineered for active supply chain teams.",
      features: ["1,000 Documents / Mo", "Email Gateway Access", "Dedicated AI Oracle Agent", "Direct ERP Webhooks", "Priority Latency"],
      button: "Elevate Tier",
      color: "orange",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Full-scale logistics automation core.",
      features: ["Unlimited Volume", "Native SAP/Oracle Sync", "On-Prem Security Mode", "Contractual SLA & Support", "Custom Schema Training"],
      button: "Initiate Audit",
      color: "blue"
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 uppercase">Industrial <span className="text-orange-500">ROI.</span></h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">Secure, high-velocity data synthesis for global trade. Select your architectural deployment level.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
        {tiers.map((tier, i) => (
          <div key={i} className={`glass border rounded-[3rem] p-12 flex flex-col relative transition-all hover:scale-[1.03] ${tier.popular ? 'border-orange-500/50 shadow-2xl shadow-orange-600/10 scale-105 z-10' : 'border-white/10 opacity-90'}`}>
            {tier.popular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-8 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">High Performance</div>
            )}
            <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter italic">{tier.name}</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-6xl font-black text-white">{tier.price}</span>
              {tier.price !== "Custom" && <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">/ monthly</span>}
            </div>
            <p className="text-sm text-slate-500 mb-10 leading-relaxed font-medium">{tier.description}</p>
            
            <div className="space-y-5 mb-12 flex-grow">
              {tier.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-4">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border ${tier.color === 'orange' ? 'border-orange-500/50 text-orange-500' : 'border-slate-800 text-slate-600'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className={`w-full py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all ${
                tier.color === 'orange' ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-2xl shadow-orange-600/30' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}
            >
              {tier.button}
            </button>
          </div>
        ))}
      </div>

      {/* Global Payment & Trust Solution Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
        <div className="glass border border-white/10 rounded-[4rem] p-16 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8">
             <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 border border-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
             </div>
           </div>
           <h4 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">Global Commercial Gateway</h4>
           <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">
             Phoenix System provides professional B2B settlement options for international markets. We utilize **Stripe Enterprise** and **Payoneer Checkout** to ensure high-trust, compliant transaction flows for our partners in the USA, EU, and beyond.
           </p>
           <div className="flex flex-wrap gap-6 items-center opacity-40">
             <div className="text-[10px] font-black uppercase tracking-widest text-white border border-white/10 px-4 py-2 rounded-lg">STRIPE_CONNECT</div>
             <div className="text-[10px] font-black uppercase tracking-widest text-white border border-white/10 px-4 py-2 rounded-lg">PAYONEER_B2B</div>
             <div className="text-[10px] font-black uppercase tracking-widest text-white border border-white/10 px-4 py-2 rounded-lg">SWIFT/SEPA</div>
           </div>
        </div>

        <div className="glass border border-white/10 rounded-[4rem] p-16">
           <h4 className="text-3xl font-black text-white mb-6 uppercase tracking-tight italic">Industrial Integrity</h4>
           <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium italic">
             "Our billing is fully compliant with international tax standards. We provide formal invoices suitable for VAT/Tax deductions. For custom Enterprise contracts, our legal team in Ukraine facilitates seamless SWIFT settlement protocols."
           </p>
           <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 border border-green-500/20 shadow-xl">
                 <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 11 12 14 22 4"/></svg>
              </div>
              <div>
                 <p className="text-xs font-black text-white uppercase tracking-widest">Audit Certified</p>
                 <p className="text-[10px] font-bold text-slate-500 uppercase">ISO 27001 Methodology</p>
              </div>
           </div>
        </div>
      </section>

      {/* Compliance Footer Logos */}
      <div className="flex flex-wrap justify-center gap-12 opacity-20 grayscale filter brightness-200">
         <div className="text-[11px] font-black uppercase tracking-[0.5em]">GDPR_COMPLIANT</div>
         <div className="text-[11px] font-black uppercase tracking-[0.5em]">SOC2_AUDITED</div>
         <div className="text-[11px] font-black uppercase tracking-[0.5em]">HIPAA_SECURE</div>
         <div className="text-[11px] font-black uppercase tracking-[0.5em]">UKRAINE_TECH_EXPORT</div>
      </div>
    </div>
  );
};
