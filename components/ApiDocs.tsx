
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-6xl mx-auto pb-24">
      <div className="glass border border-white/10 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px] -z-10"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 border-b border-white/5 pb-12">
          <div className="w-20 h-20 bg-orange-600 rounded-3xl flex items-center justify-center font-black text-4xl shadow-2xl shadow-orange-600/30 text-white rotate-3">P</div>
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase">Architectural Manifest</h1>
            <p className="text-orange-500 font-black text-sm uppercase tracking-[0.4em] mt-2">Industrial Integration v4.5 // Enterprise Ready</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Strategic Column */}
          <div className="lg:col-span-8 space-y-20">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">Autonomous Data Gateway</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 group hover:border-orange-500/30 transition-all">
                  <h3 className="text-orange-500 font-black text-[10px] uppercase tracking-widest mb-4">01 // EMAIL GATEWAY (BETA)</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6 font-medium">
                    Native SMTP integration for high-volume logistics. Route all your engineering scans and invoices to <code>inbound@phoenix-ai.io</code> for zero-touch processing.
                  </p>
                  <div className="flex gap-3">
                    <span className="text-[9px] font-black bg-orange-500/10 text-orange-500 px-3 py-1 rounded-lg border border-orange-500/20">SMTP-TLS</span>
                    <span className="text-[9px] font-black bg-orange-500/10 text-orange-500 px-3 py-1 rounded-lg border border-orange-500/20">AUTO-ROUTING</span>
                  </div>
                </div>

                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 group hover:border-blue-500/30 transition-all">
                  <h3 className="text-blue-500 font-black text-[10px] uppercase tracking-widest mb-4">02 // ERP CONNECTOR HUB</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6 font-medium">
                    Pre-built logic for SAP S/4HANA, QuickBooks Enterprise, and Oracle Cloud. Maps Phoenix JSON output directly into your accounting structure.
                  </p>
                  <div className="flex gap-3">
                    <span className="text-[9px] font-black bg-blue-500/10 text-blue-500 px-3 py-1 rounded-lg border border-blue-500/20">WEBHOOKS</span>
                    <span className="text-[9px] font-black bg-blue-500/10 text-blue-500 px-3 py-1 rounded-lg border border-blue-500/20">REST-SYNC</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1 h-8 bg-purple-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">Strategic Advantage (The Moat)</h2>
              </div>
              <div className="space-y-8">
                <div className="flex gap-8 p-6 bg-slate-900/40 rounded-3xl border border-white/5">
                  <span className="text-orange-500 font-black text-2xl italic opacity-50 shrink-0">I</span>
                  <div>
                    <h4 className="font-black text-white mb-2 uppercase text-xs tracking-widest">Heuristic Verification Engine</h4>
                    <p className="text-sm text-slate-500 leading-relaxed italic">"Phoenix doesn't just read data; it audits it against global industrial pricing benchmarks and historical procurement trends."</p>
                  </div>
                </div>
                <div className="flex gap-8 p-6 bg-slate-900/40 rounded-3xl border border-white/5">
                  <span className="text-orange-500 font-black text-2xl italic opacity-50 shrink-0">II</span>
                  <div>
                    <h4 className="font-black text-white mb-2 uppercase text-xs tracking-widest">Low-Code Industrial Logic</h4>
                    <p className="text-sm text-slate-500 leading-relaxed italic">"Designed for logistics managers, not just developers. The UI allows for manual 'Human-in-the-loop' verification to maintain 99.9% accuracy."</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Specs */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-900 border border-white/5 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl group-hover:bg-orange-600/20 transition-all"></div>
               <h3 className="text-white font-black mb-10 text-[11px] uppercase tracking-[0.3em] border-b border-white/5 pb-4">Compliance Status</h3>
               <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">GDPR / SOC2</span>
                    <span className="text-[9px] font-black bg-green-500/10 text-green-500 px-3 py-1 rounded-full">ACTIVE</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">TLS ENCRYPTION</span>
                    <span className="text-[9px] font-black bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full">1.3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">Uptime SLA</span>
                    <span className="text-[9px] font-black bg-purple-500/10 text-purple-500 px-3 py-1 rounded-full">99.9%</span>
                  </div>
               </div>
            </div>

            <div className="p-10 glass rounded-[3rem] border border-white/10">
               <h3 className="text-orange-500 font-black mb-10 text-[11px] uppercase tracking-[0.3em]">Deployment Velocity</h3>
               <div className="space-y-10">
                  <div>
                    <div className="flex justify-between mb-3">
                      <p className="text-xs font-black text-white uppercase tracking-widest">Email Parsing</p>
                      <p className="text-[10px] font-black text-orange-500">BETA // 85%</p>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden shadow-inner">
                      <div className="bg-orange-600 h-full w-[85%] shadow-lg shadow-orange-600/50"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-3">
                      <p className="text-xs font-black text-white uppercase tracking-widest">ERP Connectors</p>
                      <p className="text-[10px] font-black text-blue-400">DEV // 45%</p>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden shadow-inner">
                      <div className="bg-blue-600 h-full w-[45%] shadow-lg shadow-blue-600/50"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-3">
                      <p className="text-xs font-black text-white uppercase tracking-widest">Pricing Predictor</p>
                      <p className="text-[10px] font-black text-purple-400">RESEARCH // 15%</p>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden shadow-inner">
                      <div className="bg-purple-600 h-full w-[15%] shadow-lg shadow-purple-600/50"></div>
                    </div>
                  </div>
               </div>
            </div>

            <div className="p-10 bg-orange-600 rounded-[3rem] text-white shadow-2xl shadow-orange-600/20 hover:scale-105 transition-transform">
               <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-4">Partner With Us</h3>
               <p className="text-sm font-bold mb-8 opacity-90 leading-relaxed italic">"Scale your operations with Phoenix. We provide the infrastructure; you provide the growth."</p>
               <button className="w-full bg-slate-950 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-slate-900 transition-all shadow-2xl">
                 Contact Sales
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
