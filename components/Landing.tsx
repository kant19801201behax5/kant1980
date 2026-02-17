
import React from 'react';
import { AppView } from '../types';

interface LandingProps {
  setView: (view: AppView) => void;
}

export const Landing: React.FC<LandingProps> = ({ setView }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block bg-orange-600/10 text-orange-500 border border-orange-600/20 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 animate-pulse-soft">
            Enterprise Industrial Intelligence
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
            Data Extraction <br />
            <span className="text-orange-500">Redefined.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Phoenix AI turns industrial chaos into precision data. Automated recognition of <strong>Invoices, RFQs, and Technical Specs</strong> with 99.8% SKU accuracy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="group w-full sm:w-auto px-12 py-6 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-600/30 flex items-center justify-center gap-3"
            >
              Open Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <button 
               onClick={() => setView(AppView.API_DOCS)}
               className="w-full sm:w-auto px-12 py-6 glass border border-white/10 hover:bg-white/5 font-black rounded-2xl text-xl transition-all"
            >
              System Manifest
            </button>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 right-[-5%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] -z-10"></div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 border-y border-white/5 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-black text-white mb-1">&lt; 3s</p>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Processing Time</p>
          </div>
          <div>
            <p className="text-4xl font-black text-white mb-1">99.8%</p>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">SKU Precision</p>
          </div>
          <div>
            <p className="text-4xl font-black text-white mb-1">Multilingual</p>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">RU / EN / DE Support</p>
          </div>
          <div>
            <p className="text-4xl font-black text-white mb-1">Ready</p>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">ERP Connectors</p>
          </div>
        </div>
      </section>

      {/* Strategic Value Grid */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Engineered for <br/><span className="text-orange-500 underline decoration-4 underline-offset-8">Supply Chains.</span></h2>
            <p className="text-slate-400 text-lg">We solve the "Last Mile" of data entry. No more manual typing, no more transposition errors.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="glass border border-white/5 p-8 rounded-3xl hover:border-orange-500/30 transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 mb-6 font-black text-xl">01</div>
              <h3 className="text-xl font-black mb-4">Industrial Parsing</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-grow">Deep understanding of technical nomenclature. From hydraulic valves to electronic components.</p>
           </div>
           <div className="glass border border-white/5 p-8 rounded-3xl hover:border-orange-500/30 transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 mb-6 font-black text-xl">02</div>
              <h3 className="text-xl font-black mb-4">Verification Loop</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-grow">Automated sanity checks. Cross-references line items with grand totals to ensure financial integrity.</p>
           </div>
           <div className="glass border border-white/5 p-8 rounded-3xl hover:border-orange-500/30 transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 mb-6 font-black text-xl">03</div>
              <h3 className="text-xl font-black mb-4">Direct Integration</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-grow">One-click export to 1C, SAP, and custom ERP systems. Instant data flow, zero friction.</p>
           </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass p-12 md:p-24 rounded-[4rem] border border-white/10 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Stop Typing. <br/>Start Scaling.</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto font-medium">Join the industrial revolution. Deploy Phoenix AI within your infrastructure in minutes.</p>
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="bg-orange-600 hover:bg-orange-500 px-16 py-6 rounded-2xl text-2xl font-black text-white transition-all hover:scale-110 active:scale-95 shadow-2xl shadow-orange-600/40"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>
      
      <footer className="py-20 border-t border-white/5 text-center text-slate-600 text-[10px] tracking-[0.4em] uppercase font-bold">
        <p>&copy; 2024 PHOENIX AI | THE DATA INTEGRATOR</p>
      </footer>
    </div>
  );
};
