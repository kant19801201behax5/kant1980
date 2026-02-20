
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-6xl mx-auto pb-24">
      <div className="glass border border-white/10 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px] -z-10"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 border-b border-white/5 pb-12">
          <div className="w-20 h-20 bg-orange-600 rounded-3xl flex items-center justify-center font-black text-4xl shadow-2xl shadow-orange-600/30 text-white rotate-3">P</div>
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic">Legal & Support</h1>
            <p className="text-orange-500 font-black text-sm uppercase tracking-[0.4em] mt-2">Support Contacts · Legal Information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-20">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-10 bg-green-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">Support & Communication</h2>
              </div>
              <div className="space-y-6">
                 <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem]">
                    <h4 className="text-white font-black text-xs uppercase tracking-widest mb-4">Direct Communication Channels</h4>
                    <div className="space-y-4 font-mono text-sm">
                       <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-white/5">
                          <span className="text-slate-500 uppercase font-black text-[10px]">Technical Support:</span>
                          <span className="text-orange-500 font-black">support@phoenix-ai.com</span>
                       </div>
                       <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-white/5">
                          <span className="text-slate-500 uppercase font-black text-[10px]">Commercial Inquiries:</span>
                          <span className="text-blue-500 font-black">billing@phoenix-ai.com</span>
                       </div>
                       <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-white/5">
                          <span className="text-slate-500 uppercase font-black text-[10px]">Telegram HQ:</span>
                          <span className="text-white">@PhoenixSystem_Bot</span>
                       </div>
                    </div>
                 </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-10 bg-blue-500 rounded-full"></div>
                <h2 className="text-3xl font-black text-white tracking-tight uppercase">Data Security</h2>
              </div>
              <div className="p-10 bg-white/5 rounded-[3rem] border border-white/5 relative group hover:border-green-500/30 transition-all">
                   <h4 className="text-green-500 font-black text-[11px] uppercase tracking-[0.3em] mb-6">How We Handle Your Files</h4>
                   <p className="text-sm text-slate-400 leading-relaxed text-justify mb-8 font-medium">
                     Every uploaded document is processed in an isolated environment and deleted after extraction. We never store your files or share extracted data with third parties. Your documents are analyzed solely to produce structured output for your use.
                   </p>
                </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="p-10 bg-slate-900 border border-white/5 rounded-[3rem] text-white shadow-2xl">
               <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-4 text-green-500">Legal Registry</h3>
               <div className="space-y-4 mb-8 font-mono text-[10px]">
                  <div>
                    <span className="text-slate-500 block mb-1">REG_ADDRESS:</span>
                    <span>Kiev, Ukraine // Industrial Node UA-04</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">COMPLIANCE_OFFICER:</span>
                    <span>compliance@phoenix-ai.com</span>
                  </div>
               </div>
               <button className="w-full bg-white text-slate-950 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-slate-200 transition-all shadow-xl">
                 Download Terms
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
