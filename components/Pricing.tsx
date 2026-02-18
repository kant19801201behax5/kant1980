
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
      description: "Perfect for testing industrial flows.",
      features: ["10 Document Scans / Mo", "Standard Extraction", "PDF Export", "Single Mode Support"],
      button: "Start Free",
      color: "slate"
    },
    {
      name: "Professional",
      price: "$299",
      description: "For active logistics & warehouse teams.",
      features: ["1,000 Documents / Mo", "Blueprint (BOM) Mode", "Email-to-Data Gateway", "Dedicated AI Agent", "Priority Latency"],
      button: "Upgrade to Pro",
      color: "orange",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Full supply chain automation.",
      features: ["Unlimited Documents", "Native ERP Connectors", "Custom Logic Training", "On-Prem Deployment", "24/7 Strategic Support"],
      button: "Contact Sales",
      color: "blue"
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 uppercase">Scalable <span className="text-orange-500">Intelligence.</span></h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">Transparent pricing engineered for industrial ROI. Choose your deployment tier.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier, i) => (
          <div key={i} className={`glass border rounded-[3rem] p-10 flex flex-col relative transition-all hover:scale-105 ${tier.popular ? 'border-orange-500/50 shadow-2xl shadow-orange-600/10 scale-105' : 'border-white/10'}`}>
            {tier.popular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Most Strategic</div>
            )}
            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">{tier.name}</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-black text-white">{tier.price}</span>
              {tier.price !== "Custom" && <span className="text-slate-500 font-bold uppercase text-xs">/ month</span>}
            </div>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium">{tier.description}</p>
            
            <div className="space-y-4 mb-10 flex-grow">
              {tier.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tier.color === 'orange' ? '#f97316' : '#64748b'} strokeWidth="3" className="shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                  <span className="text-xs font-bold text-slate-300">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                tier.color === 'orange' ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-xl shadow-orange-600/30' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
              }`}
            >
              {tier.button}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 glass border border-white/10 rounded-[4rem] p-12 flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="max-w-xl">
           <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">Need a customized industrial solution?</h4>
           <p className="text-slate-400 text-sm leading-relaxed">Our engineering team can build custom extraction schemas for specific manufacturing blueprints or proprietary logistics forms. Let's discuss your technical requirements.</p>
         </div>
         <button className="bg-white text-slate-950 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shrink-0">
           Request Architecture Audit
         </button>
      </div>
      
      <div className="mt-20 flex flex-wrap justify-center gap-8 opacity-40 grayscale pointer-events-none">
         <div className="text-[10px] font-black uppercase tracking-[0.4em]">ISO 27001</div>
         <div className="text-[10px] font-black uppercase tracking-[0.4em]">SOC2 READY</div>
         <div className="text-[10px] font-black uppercase tracking-[0.4em]">GDPR COMPLIANT</div>
         <div className="text-[10px] font-black uppercase tracking-[0.4em]">HIPAA ELIGIBLE</div>
      </div>
    </div>
  );
};
