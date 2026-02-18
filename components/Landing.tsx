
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
            Strategic Industrial Asset v4.5
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
            Precision Intelligence. <br />
            <span className="text-orange-500">Global Scale.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Phoenix AI is not just a parser—it's your autonomous data backbone. Engineered for <strong>Logistics, Engineering, and Global Trade</strong>.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="group w-full sm:w-auto px-12 py-6 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-600/30 flex items-center justify-center gap-3"
            >
              Initialize Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <button 
               onClick={() => setView(AppView.API_DOCS)}
               className="w-full sm:w-auto px-12 py-6 glass border border-white/10 hover:bg-white/5 font-black rounded-2xl text-xl transition-all"
            >
              Roadmap & Specs
            </button>
          </div>
        </div>
        
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* Industrial Evolution (Roadmap) Section */}
      <section className="py-24 px-6 bg-slate-900/20 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black mb-16 text-center uppercase tracking-widest">The Industrial Evolution</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Phase 1 */}
            <div className="relative z-10">
              <div className="text-orange-500 font-black text-xs mb-4">PHASE 01 // ACTIVE</div>
              <h3 className="text-xl font-bold mb-4 text-white">Multi-Modality Engine</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Advanced extraction for Invoices, Blueprints (BOM), and Reconciliation reports with heuristic risk analysis.</p>
              <div className="mt-6 w-full bg-white/5 h-1 rounded-full"><div className="bg-orange-500 h-full w-full"></div></div>
            </div>
            {/* Phase 2 */}
            <div className="relative z-10 opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-blue-400 font-black text-xs mb-4">PHASE 02 // Q1 2025</div>
              <h3 className="text-xl font-bold mb-4 text-white">Autonomous Connectors</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Email-to-Data gateway and direct ERP hooks (SAP, QuickBooks, Oracle). Zero-touch document processing.</p>
              <div className="mt-6 w-full bg-white/5 h-1 rounded-full"><div className="bg-blue-400 h-full w-[40%] animate-pulse"></div></div>
            </div>
            {/* Phase 3 */}
            <div className="relative z-10 opacity-60 hover:opacity-100 transition-opacity">
              <div className="text-purple-400 font-black text-xs mb-4">PHASE 03 // Q2 2025</div>
              <h3 className="text-xl font-bold mb-4 text-white">Market Intelligence</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Predictive pricing analytics and global supply chain risk mapping based on processed industrial data.</p>
              <div className="mt-6 w-full bg-white/5 h-1 rounded-full"><div className="bg-purple-400 h-full w-[10%]"></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Advantage Grid */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black mb-8 leading-tight">Why Phoenix <br/><span className="text-orange-500 italic">Dominates.</span></h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 uppercase text-xs tracking-widest">Enterprise Privacy</h4>
                  <p className="text-slate-500 text-sm leading-relaxed text-justify">Unlike generic bots, Phoenix is built for secure industrial environments. Local processing and zero-retention policies ensure your trade secrets stay yours.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 uppercase text-xs tracking-widest">Deep Schema Logic</h4>
                  <p className="text-slate-500 text-sm leading-relaxed text-justify">We don't just extract text; we reconstruct the business logic. Phoenix understands the relationship between a part on a drawing and its cost in an invoice.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="glass p-8 rounded-[3rem] border border-white/10 relative">
             <div className="absolute -top-6 -right-6 bg-orange-600 px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest animate-bounce">Market Ready</div>
             <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" className="rounded-2xl grayscale opacity-50 mb-8" alt="Industrial Focus" />
             <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-4">System Verdict</p>
             <p className="text-2xl font-black text-white italic">"The only AI solution capable of processing cross-document reconciliation at millisecond latency."</p>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass p-12 md:p-24 rounded-[4rem] border border-white/10 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Scale Your <br/>Operations.</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto font-medium text-center">Move from manual oversight to autonomous intelligence. Phoenix AI is the future of industrial data management.</p>
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="bg-orange-600 hover:bg-orange-500 px-16 py-6 rounded-2xl text-2xl font-black text-white transition-all hover:scale-110 active:scale-95 shadow-2xl shadow-orange-600/40"
            >
              Start Evolution
            </button>
          </div>
        </div>
      </section>
      
      <footer className="py-20 border-t border-white/5 text-center text-slate-600 text-[10px] tracking-[0.4em] uppercase font-bold">
        <p>&copy; 2024 PHOENIX AI | INDUSTRIAL INTELLIGENCE SYSTEM</p>
      </footer>
    </div>
  );
};
