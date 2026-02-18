
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-5xl mx-auto pb-20">
      <div className="glass border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center font-black text-2xl shadow-lg shadow-orange-600/20 text-white">P</div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Technical Manifest</h1>
            <p className="text-orange-500 font-bold text-sm uppercase tracking-widest">Enterprise Integration v4.5</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">Autonomous Data Flow</h2>
              <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <h3 className="text-orange-500 font-black text-[10px] uppercase tracking-widest mb-3">01 // Email Gateway (BETA)</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Send documents directly to <code>inbound@phoenix-ai.io</code>. Phoenix automatically identifies document type, mode, and routing rules without manual login.
                  </p>
                  <div className="flex gap-2">
                    <span className="text-[8px] font-black bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded">SMTP</span>
                    <span className="text-[8px] font-black bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded">S/MIME</span>
                  </div>
                </div>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <h3 className="text-blue-500 font-black text-[10px] uppercase tracking-widest mb-3">02 // ERP Connector Hub</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Native webhooks for SAP S/4HANA, QuickBooks Online, and 1C Enterprise. Auto-mapping of Phoenix JSON schema to target accounting structures.
                  </p>
                  <div className="flex gap-2">
                    <span className="text-[8px] font-black bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded">REST API</span>
                    <span className="text-[8px] font-black bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded">Webhooks</span>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">Global Compliance</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl">
                  <h3 className="font-bold text-green-500 mb-2 uppercase text-[10px] tracking-widest">GDPR / SOC2</h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed">End-to-end encryption for all industrial data. No image data is stored on our servers after processing completion.</p>
                </div>
                <div className="bg-slate-900 border border-white/5 p-6 rounded-2xl">
                  <h3 className="font-bold text-yellow-500 mb-2 uppercase text-[10px] tracking-widest">ISO 27001</h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed">Rigorous audit logs for every data extraction event, ensuring complete transparency in supply chain auditing.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">The Moat Strategy</h2>
              <ul className="space-y-6 text-sm text-slate-400">
                <li className="flex gap-4">
                  <span className="text-orange-500 font-black shrink-0">01</span>
                  <span><strong>Heuristic Verification:</strong> Phoenix doesn't just read; it cross-references line items with global pricing trends and historical data.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-orange-500 font-black shrink-0">02</span>
                  <span><strong>Low-Code Integration:</strong> We focus on "Zero-Code" setup for logistics managers, making Phoenix easy to adopt and hard to replace.</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-white/5 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl group-hover:bg-orange-600/20 transition-all"></div>
               <h3 className="text-white font-black mb-6 text-[10px] uppercase tracking-widest">System Scalability</h3>
               <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-slate-500">Concurrency</span>
                    <span className="text-[10px] font-black bg-green-500/10 text-green-500 px-2 py-0.5 rounded">Unlimited</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-slate-500">Data Residency</span>
                    <span className="text-[10px] font-black bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded">Regional (US/EU)</span>
                  </div>
               </div>
            </div>

            <div className="p-8 glass rounded-[2rem] border border-white/10">
               <h3 className="text-orange-500 font-black mb-6 text-[10px] uppercase tracking-widest">Industrial Roadmap</h3>
               <div className="space-y-8">
                  <div>
                    <p className="text-xs font-bold text-white mb-2">Email Gateway</p>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-600 h-full w-[85%] shadow-lg shadow-orange-600/50"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white mb-2">ERP Connectors</p>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full w-[45%]"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white mb-2">Market Pricing Analytics</p>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-purple-600 h-full w-[15%]"></div>
                    </div>
                  </div>
               </div>
            </div>

            <div className="p-8 bg-orange-600 rounded-[2rem] text-white">
               <h3 className="font-black text-xs uppercase tracking-widest mb-3">Enterprise Sales</h3>
               <p className="text-sm font-bold mb-4 opacity-90 leading-relaxed">Ready to deploy Phoenix in your warehouse or engineering office?</p>
               <button className="w-full bg-slate-950 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-900 transition-colors">
                 Contact Solutions
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
