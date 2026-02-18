
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-6xl mx-auto pb-24">
      <div className="glass border border-white/10 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px] -z-10"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 border-b border-white/5 pb-12">
          <div className="w-20 h-20 bg-orange-600 rounded-3xl flex items-center justify-center font-black text-4xl shadow-2xl shadow-orange-600/30 text-white rotate-3">P</div>
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic">Integrity Manifest</h1>
            <p className="text-orange-500 font-black text-sm uppercase tracking-[0.4em] mt-2">Compliance v4.5 // Enterprise Security</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Strategic Column */}
          <div className="lg:col-span-8 space-y-20">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-10 bg-green-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">Anti-Scam & Malware Protocols</h2>
              </div>
              <div className="space-y-10">
                <div className="p-10 bg-white/5 rounded-[3rem] border border-white/5 relative group hover:border-green-500/30 transition-all">
                   <div className="absolute top-8 right-8 text-green-500/20 group-hover:text-green-500/40 transition-colors">
                     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                   </div>
                   <h4 className="text-green-500 font-black text-[11px] uppercase tracking-[0.3em] mb-6">Threat Mitigation</h4>
                   <p className="text-sm text-slate-400 leading-relaxed text-justify mb-8 font-medium">
                     Every file ingested into the Phoenix System undergoes a dual-layer sanitization process. We isolate the payload in a virtualized sandbox to prevent Cross-Site Scripting (XSS) or hidden neural-injection attacks. Our API acts as a one-way bridge: your data is analyzed, structured, and immediately purged from volatile memory.
                   </p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900/60 rounded-2xl border border-white/5 flex items-center gap-3">
                         <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                         <span className="text-[9px] font-black text-white uppercase tracking-widest">Sandbox Execution</span>
                      </div>
                      <div className="p-4 bg-slate-900/60 rounded-2xl border border-white/5 flex items-center gap-3">
                         <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                         <span className="text-[9px] font-black text-white uppercase tracking-widest">Rate-Limit Guarding</span>
                      </div>
                   </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-10 bg-blue-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">International Settlement Law</h2>
              </div>
              <div className="space-y-8">
                <div className="p-10 glass rounded-[3rem] border border-white/10">
                   <h4 className="text-blue-500 font-black text-[11px] uppercase tracking-[0.3em] mb-6">SWIFT & Payoneer Compliance</h4>
                   <p className="text-sm text-slate-400 leading-relaxed mb-8 font-medium">
                     For our international B2B partners, we offer structured legal settlement. We do not utilize personal banking cards for high-value contracts. All Enterprise-level payments are facilitated via **Payoneer Enterprise** or **Stripe Connect**, ensuring full transparency and compliance with US/EU financial regulations.
                   </p>
                   <ul className="space-y-4">
                      <li className="flex gap-4 p-5 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                        <span className="text-blue-500 font-black italic">!</span>
                        <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed">Invoice-based settlement for VAT reporting is provided for all Professional and Enterprise tiers.</p>
                      </li>
                      <li className="flex gap-4 p-5 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                        <span className="text-blue-500 font-black italic">!</span>
                        <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed">Contracts are governed by International Commercial Law, providing legal recourse for our global clients.</p>
                      </li>
                   </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Specs */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-10 glass rounded-[3rem] border border-white/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 rounded-full blur-2xl"></div>
               <h3 className="text-orange-500 font-black mb-10 text-[11px] uppercase tracking-[0.3em]">Trust Center</h3>
               <div className="space-y-4">
                  <button className="w-full text-left text-xs font-bold text-slate-400 hover:text-white transition-colors border-b border-white/5 pb-3 uppercase tracking-widest">Terms of Service</button>
                  <button className="w-full text-left text-xs font-bold text-slate-400 hover:text-white transition-colors border-b border-white/5 pb-3 uppercase tracking-widest">GDPR / Privacy Policy</button>
                  <button className="w-full text-left text-xs font-bold text-slate-400 hover:text-white transition-colors border-b border-white/5 pb-3 uppercase tracking-widest">Security Whitepaper</button>
                  <button className="w-full text-left text-xs font-bold text-slate-400 hover:text-white transition-colors border-b border-white/5 pb-3 uppercase tracking-widest">Risk Disclosure</button>
               </div>
            </div>

            <div className="p-10 bg-slate-900 border border-white/5 rounded-[3rem] text-white shadow-2xl">
               <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-4 text-green-500">Node Location</h3>
               <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-[10px] font-black">
                     <span className="text-slate-500 uppercase">Primary Node:</span>
                     <span className="text-white">UKRAINE_L_01</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black">
                     <span className="text-slate-500 uppercase">CDN Relay:</span>
                     <span className="text-white">GLOBAL_CLOUDFLARE</span>
                  </div>
               </div>
               <button className="w-full bg-white text-slate-950 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-slate-200 transition-all shadow-xl">
                 Verify Compliance
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
