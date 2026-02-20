
import React from 'react';
import { AppView } from '../types';

interface LandingProps {
  setView: (view: AppView) => void;
  openGuide: () => void;
}

export const Landing: React.FC<LandingProps> = ({ setView, openGuide }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block bg-orange-600/10 text-orange-500 border border-orange-600/20 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            AI Document Processing · Beta v1.0 · Live
          </div>
          <h1 className="text-6xl md:text-9xl font-black mb-8 leading-[0.85] tracking-tighter">
            INTELLIGENT <br />
            <span className="text-orange-500">DOCUMENTS.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Phoenix AI extracts structured data from <strong>invoices, blueprints, and spreadsheets</strong> in seconds — ready to export into your ERP, 1C, or accounting system.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setView(AppView.DASHBOARD)}
              className="group w-full sm:w-auto px-12 py-7 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-600/30 flex items-center justify-center gap-3"
            >
              Try Free — 5 Scans
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <button
              onClick={openGuide}
              className="w-full sm:w-auto px-12 py-7 glass border border-white/10 hover:bg-white/5 font-black rounded-2xl text-xl transition-all"
            >
              How It Works
            </button>
          </div>
          <p className="mt-6 text-[11px] text-slate-600 font-bold uppercase tracking-widest">No credit card · No registration · 5 free document scans</p>
        </div>

        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* What it does */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="glass border border-white/10 rounded-[3.5rem] p-12 md:p-20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[100px] transition-all group-hover:bg-orange-500/10"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6 text-orange-500 font-black text-xs uppercase tracking-[0.3em]">
                <div className="w-8 h-[2px] bg-orange-500"></div>
                What We Do
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8 italic tracking-tighter uppercase">
                Phoenix — это <br/>
                <span className="text-orange-500">AI-интегратор данных.</span>
              </h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed mb-10">
                Загрузите фото или PDF документа — получите структурированные данные: клиент, позиции, артикулы, количество, цены. Всё готово к экспорту в Excel, 1C или вашу ERP-систему.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-2xl font-black text-white mb-1 tracking-tighter">&lt; 10s</p>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Per Document</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white mb-1 tracking-tighter">PDF · DWG · XLSX</p>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Supported Formats</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-slate-950 border border-white/5 rounded-[2rem] p-8 font-mono text-[11px] leading-loose text-slate-500 shadow-2xl relative z-10">
                <div className="flex justify-between border-b border-white/5 pb-4 mb-4">
                  <span className="text-orange-500 font-black tracking-widest uppercase">output.json</span>
                  <span className="text-green-500 font-black text-[9px]">✓ Extracted</span>
                </div>
                <p><span className="text-blue-400">"client":</span> <span className="text-white">"Tesla Giga Berlin"</span>,</p>
                <p><span className="text-blue-400">"doc_type":</span> <span className="text-white">"INVOICE"</span>,</p>
                <p><span className="text-blue-400">"total_sum":</span> <span className="text-orange-400">45200.50</span>,</p>
                <p><span className="text-blue-400">"items":</span> [</p>
                <p className="pl-4">{"{ "}<span className="text-green-400">"name"</span>: <span className="text-white">"Steel Beam A40"</span>,</p>
                <p className="pl-6"><span className="text-green-400">"qty"</span>: <span className="text-orange-400">120</span>, <span className="text-green-400">"price"</span>: <span className="text-orange-400">376.67</span> {"}"}</p>
                <p>]</p>
                <div className="absolute -bottom-4 -right-4 bg-orange-600 text-white px-4 py-2 rounded-lg font-black italic text-xs rotate-3 shadow-2xl">
                  Export → 1C / Excel
                </div>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Use Cases */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black uppercase tracking-widest text-white mb-4">Three Document Types</h2>
          <p className="text-slate-500 font-bold text-sm">Upload once — get structured data instantly</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              ),
              color: 'text-orange-500 bg-orange-600/10 border-orange-500/20',
              label: 'Invoice · PDF',
              title: 'Invoices & Bills',
              desc: 'Extract client, line items, SKUs, quantities, unit prices and totals. Verify math automatically.'
            },
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/><line x1="13" y1="13" x2="17" y2="13"/></svg>
              ),
              color: 'text-blue-400 bg-blue-600/10 border-blue-500/20',
              label: 'Blueprint · DWG / PDF',
              title: 'Technical Drawings',
              desc: 'Parse bill of materials from engineering blueprints. Extract part numbers, materials, specs.'
            },
            {
              icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
              ),
              color: 'text-green-400 bg-green-600/10 border-green-500/20',
              label: 'Reconciliation · XLSX',
              title: 'Data Reconciliation',
              desc: 'Compare two documents, detect price variances, missing SKUs, quantity discrepancies instantly.'
            }
          ].map((item, i) => (
            <div key={i} className={`glass border rounded-3xl p-8 flex flex-col gap-5 hover:scale-[1.02] transition-all ${item.color.split(' ').find(c => c.startsWith('border'))}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <p className={`text-[9px] font-black uppercase tracking-widest mb-2 ${item.color.split(' ')[0]}`}>{item.label}</p>
                <h3 className="text-xl font-black text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-32 px-6 bg-slate-900/20 border-y border-white/5 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-widest text-white mb-2">Development Roadmap</h2>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Current Status: Beta · Accepting First Clients</p>
            </div>
            <span className="text-orange-500 font-black text-6xl italic leading-none opacity-20">2026</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            <div className="relative z-10 p-8 glass border border-orange-500/30 rounded-3xl bg-orange-600/5">
              <div className="absolute -top-4 -right-4 bg-green-500 text-slate-950 px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">Live Now</div>
              <div className="w-12 h-12 bg-orange-600/20 text-orange-500 rounded-xl flex items-center justify-center mb-6 font-black border border-orange-600/30">01</div>
              <div className="text-orange-500 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Phase 1 · Core Engine</div>
              <h3 className="text-2xl font-black mb-4 text-white">AI Extraction</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Invoice, Blueprint and Reconciliation processing fully operational. Admin panel, billing and PDF export active.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-full shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
              </div>
            </div>

            <div className="relative z-10 p-8 glass border border-blue-500/30 rounded-3xl bg-blue-600/5 group">
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">Q2 2026</div>
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-xl flex items-center justify-center mb-6 font-black border border-blue-600/30 transition-all group-hover:scale-110">02</div>
              <div className="text-blue-400 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Phase 2 · Integrations</div>
              <h3 className="text-2xl font-black mb-4 text-white">ERP Connectors</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Direct API gateway. Native 1C and SAP connectors. Real-time sync to your accounting system without manual export.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-400 h-full w-[30%] animate-pulse"></div>
              </div>
            </div>

            <div className="relative z-10 p-8 glass border border-white/5 rounded-3xl group">
              <div className="absolute -top-4 -right-4 bg-slate-700 text-slate-300 px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg">Q3 2026</div>
              <div className="w-12 h-12 bg-purple-600/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 font-black border border-purple-600/30 transition-all group-hover:scale-110">03</div>
              <div className="text-purple-400 font-black text-[10px] mb-4 uppercase tracking-[0.2em]">Phase 3 · Intelligence</div>
              <h3 className="text-2xl font-black mb-4 text-white">Predictive Analytics</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Supply chain risk mapping. Automated price variance forecasting and global market benchmarking.</p>
              <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-400 h-full w-[5%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Phoenix */}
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
                  <h4 className="font-black text-white mb-3 uppercase text-sm tracking-widest">Built for Industry</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">Unlike generic parsers, Phoenix understands industrial documents — multi-page engineering specs, complex BOM structures, and procurement invoices with non-standard layouts.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 rounded-3xl flex items-center justify-center text-blue-500 border border-white/5 group-hover:border-blue-500/50 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-sm tracking-widest">Context-Aware Extraction</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">Phoenix doesn't just read text — it understands relationships. Links BOM entries to pricing, verifies totals, and flags anomalies before they reach your accounting department.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-16 h-16 shrink-0 bg-white/5 rounded-3xl flex items-center justify-center text-green-500 border border-white/5 group-hover:border-green-500/50 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-sm tracking-widest">Zero Data Retention</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">Your documents are processed and immediately discarded. No storage, no training on your data. Safe for confidential trade and engineering specs.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Preview */}
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-orange-600/20 blur-[80px] rounded-full"></div>
            <div className="glass p-10 rounded-[3rem] border border-white/10 relative shadow-2xl space-y-6">
              <div className="absolute top-8 right-8 bg-green-500/10 text-green-500 border border-green-500/20 px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest">No Card Required</div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight mt-8">Simple Pricing</h3>

              {[
                { tier: 'Starter', price: '$0', desc: '5 documents/month', color: 'text-slate-400', active: true },
                { tier: 'Professional', price: '$299', desc: '1,000 documents/month', color: 'text-orange-400', active: false },
                { tier: 'Enterprise', price: 'Custom', desc: 'Unlimited + ERP connectors', color: 'text-blue-400', active: false },
              ].map((p, i) => (
                <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${p.active ? 'bg-orange-600/10 border-orange-500/20' : 'bg-white/[0.02] border-white/5'}`}>
                  <div>
                    <p className={`font-black text-sm uppercase ${p.color}`}>{p.tier}</p>
                    <p className="text-[10px] text-slate-500 font-bold">{p.desc}</p>
                  </div>
                  <p className={`font-black text-xl ${p.color}`}>{p.price}</p>
                </div>
              ))}

              <button
                onClick={() => setView(AppView.PRICING)}
                className="w-full py-4 bg-white text-slate-950 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                See Full Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-6">
        <div className="max-w-5xl mx-auto glass p-16 md:p-32 rounded-[5rem] border border-white/10 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-blue-600/5"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-8xl font-black mb-10 leading-[0.85] tracking-tighter">
              STOP MANUAL<br/><span className="text-orange-500">DATA ENTRY.</span>
            </h2>
            <p className="text-2xl text-slate-400 mb-6 max-w-2xl mx-auto font-medium leading-relaxed">
              Upload your first document and see the result in under 10 seconds.
            </p>
            <p className="text-sm text-slate-500 mb-12 uppercase font-black tracking-widest">Free · No registration · No card</p>
            <button
              onClick={() => setView(AppView.DASHBOARD)}
              className="bg-orange-600 hover:bg-orange-500 px-20 py-8 rounded-[2rem] text-3xl font-black text-white transition-all hover:scale-110 active:scale-95 shadow-[0_20px_60px_-15px_rgba(249,115,22,0.6)]"
            >
              Start Free Today
            </button>
          </div>
        </div>
      </section>

      <footer className="py-24 border-t border-white/5 text-center text-slate-600 text-[10px] tracking-[0.5em] uppercase font-black">
        <p>&copy; 2026 PHOENIX AI | INTELLIGENT DOCUMENT PROCESSING | UKRAINE</p>
      </footer>
    </div>
  );
};
