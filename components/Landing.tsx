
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
            Strategic Industrial Asset v4.5 // BLITZKRIEG EDITION
          </div>
          <h1 className="text-6xl md:text-9xl font-black mb-8 leading-[0.85] tracking-tighter">
            INDUSTRIAL <br />
            <span className="text-orange-500">DOMINANCE.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Phoenix AI is the autonomous backbone for <strong>Global Trade and Engineering</strong>. Stop parsing. Start integrating. 
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="group w-full sm:w-auto px-12 py-7 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-600/30 flex items-center justify-center gap-3"
            >
              Initialize Dashboard
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <button 
               onClick={() => setView(AppView.API_DOCS)}
               className="w-full sm:w-auto px-12 py-7 glass border border-white/10 hover:bg-white/5 font-black rounded-2xl text-xl transition-all"
            >
              Architectural Roadmap
            </button>
          </div>
        </div>
        
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* Product Manifesto Section (User Request Integration) */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="glass border border-white/10 rounded-[3.5rem] p-12 md:p-20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[100px] transition-all group-hover:bg-orange-500/10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6 text-orange-500 font-black text-xs uppercase tracking-[0.3em]">
                <div className="w-8 h-[2px] bg-orange-500"></div>
                Mission Manifesto
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8 italic tracking-tighter uppercase">
                Phoenix — это <br/>
                <span className="text-orange-500">AI-Интегратор данных.</span>
              </h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed mb-10">
                Суть: Системный мост между бумажным хаосом прошлого и цифровым интеллектом будущего. Мы не просто читаем документы — мы встраиваем их в вашу операционную ДНК.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                   <p className="text-2xl font-black text-white mb-1 tracking-tighter">0.02s</p>
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Latency Per Layer</p>
                </div>
                <div>
                   <p className="text-2xl font-black text-white mb-1 tracking-tighter">99.8%</p>
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Extraction Fidelity</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-slate-950 border border-white/5 rounded-[2rem] p-8 font-mono text-[11px] leading-loose text-slate-500 shadow-2xl relative z-10">
                <div className="flex justify-between border-b border-white/5 pb-4 mb-4">
                  <span className="text-orange-500 font-black tracking-widest uppercase">System_Info.sys</span>
                  <span className="text-slate-800 tracking-tighter">0x882_LOADED</span>
                </div>
                <p><span className="text-blue-400"># definition</span> phoenix_core:</p>
                <p className="pl-4">"Phoenix is an <span className="text-white">Industrial Data Integrator</span>."</p>
                <p className="pl-4">"Essence: <span className="text-white">Systemic Bridge</span> between manual legacy and neural automation."</p>
                <p className="pl-4 mt-2">capabilities: [</p>
                <p className="pl-8">"Neural_OCR_Reconstruction",</p>
                <p className="pl-8">"ERP_Node_Sync",</p>
                <p className="pl-8">"BOM_Delta_Analysis"</p>
                <p className="pl-4">]</p>
                <div className="absolute -bottom-4 -right-4 bg-orange-600 text-white px-4 py-2 rounded-lg font-black italic text-xs rotate-3 shadow-2xl">
                  UA_NODE_ACTIVE
                </div>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Revised Industrial Evolution (Roadmap) */}
      <section className="py-32 px-6 bg-slate-900/20 border-y border-white/5 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-widest text-white mb-2">Project Progress</h2>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Operational Status: Node Active</p>
            </div>
            <div className="text-right">
              <span className="text-orange-500 font-black text-6xl italic leading-none opacity-20">2024.Q4</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {/* Phase 1 - COMPLETED */}
            <div className="relative z-10 p-8 glass border border-orange-500/30 rounded-3xl bg-orange-600/5">
              <div className="absolute -top-4 -right-4 bg-green-500 text-slate-950 px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">Deployed</div>
              <div className="w-12 h-12 bg-orange-600/20 text-orange-500 rounded-xl flex items-center justify-center mb-6 font-black border border-orange-600/30">01</div>
              <div className="text-orange-500 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Core // Neural Engine</div>
              <h3 className="text-2xl font-black mb-4 text-white">Multi-Modal Core</h3>
              <p className="text-sm text-slate-500 leading-relaxed text-justify">Extraction for Blueprints, BOMs, and Invoices is fully operational. Admin HQ and Billing Matrix active.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-full shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
              </div>
            </div>
            
            {/* Phase 2 - INTEGRATION */}
            <div className="relative z-10 p-8 glass border border-blue-500/30 rounded-3xl bg-blue-600/5 group">
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">Active Dev</div>
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 font-black border border-blue-600/30 transition-all group-hover:scale-110">02</div>
              <div className="text-blue-400 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Q1 2025 // Ecosystem</div>
              <h3 className="text-2xl font-black mb-4 text-white">Cloud Scaling</h3>
              <p className="text-sm text-slate-500 leading-relaxed text-justify">Migration to High-Performance Cloud Nodes. Native API Gateway and Direct ERP (SAP/1C) connectors.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-400 h-full w-[65%] animate-pulse"></div>
              </div>
            </div>
            
            {/* Phase 3 - VISION */}
            <div className="relative z-10 p-8 glass border border-white/5 rounded-3xl group">
              <div className="w-12 h-12 bg-purple-600/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 font-black border border-purple-600/30 transition-all group-hover:scale-110">03</div>
              <div className="text-purple-400 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Q2 2025 // Intelligence</div>
              <h3 className="text-2xl font-black mb-4 text-white">Predictive Edge</h3>
              <p className="text-sm text-slate-500 leading-relaxed text-justify">Predictive supply chain risk mapping. Automated price variance forecasting and global benchmarking.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-400 h-full w-[15%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Advantage Grid */}
      <section className="py-40 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
              BEYOND <br/>
              <span className="text-orange-500 italic">OCR.</span>
            </h2>
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 rounded-3xl flex items-center justify-center text-orange-500 border border-white/5 group-hover:border-orange-500/50 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-sm tracking-widest">Industrial Moat</h4>
                  <p className="text-slate-400 text-sm leading-relaxed text-justify font-medium">Unlike generic parsers, Phoenix is built for secure heavy-industry environments. We handle multi-page engineering specs with zero data retention for maximum trade secret protection.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 rounded-3xl flex items-center justify-center text-blue-500 border border-white/5 group-hover:border-blue-500/50 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-sm tracking-widest">Logic Reconstruction</h4>
                  <p className="text-slate-400 text-sm leading-relaxed text-justify font-medium">Phoenix doesn't just read words; it understands engineering relationships. It links BOM entries to procurement pricing in real-time, detecting anomalies before they hit your bottom line.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -top-12 -left-12 w-48 h-48 bg-orange-600/20 blur-[80px] rounded-full"></div>
             <div className="glass p-10 rounded-[4rem] border border-white/10 relative shadow-2xl backdrop-blur-2xl">
               <div className="absolute top-8 right-8 bg-green-500/10 text-green-500 border border-green-500/20 px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest">Status: Ready to Scale</div>
               <img 
                 src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800" 
                 className="rounded-[2.5rem] grayscale opacity-40 mb-10 border border-white/5 shadow-2xl" 
                 alt="Digital Industrial Intelligence" 
               />
               <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] mb-4">System Verdict // Internal Report</p>
               <p className="text-3xl font-black text-white italic leading-tight tracking-tighter">"Phoenix AI provides a 400% efficiency gain for US-based engineering firms by automating technical data synthesis."</p>
               <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-black">U{i}</div>)}
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase">Used by Tier 1 Contractors</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA Footer */}
      <section className="py-40 px-6">
        <div className="max-w-5xl mx-auto glass p-16 md:p-32 rounded-[5rem] border border-white/10 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-blue-600/5"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-8xl font-black mb-10 leading-[0.85] tracking-tighter">BUILD THE <br/><span className="text-orange-500">BACKBONE.</span></h2>
            <p className="text-2xl text-slate-400 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">Secure your industrial future with autonomous data intelligence. Deploy Phoenix AI in minutes.</p>
            <button 
              onClick={() => setView(AppView.DASHBOARD)}
              className="bg-orange-600 hover:bg-orange-500 px-20 py-8 rounded-[2rem] text-3xl font-black text-white transition-all hover:scale-110 active:scale-95 shadow-[0_20px_60px_-15px_rgba(249,115,22,0.6)]"
            >
              Start Evolution
            </button>
          </div>
        </div>
      </section>
      
      <footer className="py-24 border-t border-white/5 text-center text-slate-600 text-[10px] tracking-[0.5em] uppercase font-black">
        <p>&copy; 2024 PHOENIX AI | INDUSTRIAL INTELLIGENCE CORE | SECURE DATA SYNTHESIS</p>
      </footer>
    </div>
  );
};
