
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-5xl mx-auto pb-20">
      <div className="glass border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center font-black text-2xl shadow-lg shadow-orange-600/20">P</div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">System Manifest</h1>
            <p className="text-orange-500 font-bold text-sm uppercase tracking-widest">Industrial Standard v4.2</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">Industrial Blueprint</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-500 font-black uppercase tracking-widest">
                      <th className="py-3 pr-4">Component</th>
                      <th className="py-3 pr-4">Technology</th>
                      <th className="py-3">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-slate-300">
                    <tr>
                      <td className="py-4 font-bold text-white">Frontend</td>
                      <td className="py-4">React / Nginx</td>
                      <td className="py-4">Industrial Dashboard UI</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-white">API Gateway</td>
                      <td className="py-4">FastAPI / Node.js</td>
                      <td className="py-4">Request Validation & Auth</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-white">Worker Engine</td>
                      <td className="py-4">Python (Async)</td>
                      <td className="py-4">Gemini Interaction Loop</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-white">Storage</td>
                      <td className="py-4">Redis / PostgreSQL</td>
                      <td className="py-4">Persistence & Queues</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">Deployment Strategy</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                  <h3 className="font-bold text-orange-500 mb-2 uppercase text-[10px] tracking-widest">Scale A: Serverless</h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">Ideal for MVPs and small teams. Use Vercel for the front end and Railway for the backend API.</p>
                  <p className="text-[10px] text-slate-600 font-mono">Cost: $0 - $50 / mo</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                  <h3 className="font-bold text-blue-400 mb-2 uppercase text-[10px] tracking-widest">Scale B: Enterprise</h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">Full Docker orchestration (K8s). Private S3 buckets for document security and Celery for batch processing.</p>
                  <p className="text-[10px] text-slate-600 font-mono">Cost: $500+ / mo</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 text-white border-b border-white/5 pb-2">Security Manifest</h2>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex gap-4">
                  <span className="text-orange-500 font-black">01</span>
                  <span><strong>Zero-Persistence:</strong> Local document processing options available via browser memory for high-confidentiality files.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-orange-500 font-black">02</span>
                  <span><strong>Encrypted Pipes:</strong> All API communication via TLS 1.3 with AES-256 encryption.</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-orange-500 font-black">03</span>
                  <span><strong>Auth Scoping:</strong> Row-level security (RLS) ensuring managers only access their own industrial streams.</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-white/5 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl group-hover:bg-orange-600/20 transition-all"></div>
               <h3 className="text-white font-black mb-6 text-sm uppercase tracking-widest">Target Ecosystem</h3>
               <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-slate-500">Logistics</span>
                    <span className="text-[10px] font-black bg-green-500/10 text-green-500 px-2 py-0.5 rounded">Native</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-slate-500">Heavy Industry</span>
                    <span className="text-[10px] font-black bg-green-500/10 text-green-500 px-2 py-0.5 rounded">Native</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs text-slate-500">Public Tenders</span>
                    <span className="text-[10px] font-black bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded">Supported</span>
                  </div>
               </div>
            </div>

            <div className="p-8 glass rounded-3xl border border-white/10">
               <h3 className="text-orange-500 font-black mb-4 text-xs uppercase tracking-widest">Next Build Goals</h3>
               <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold text-white mb-1">Batch Processor v5.0</p>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-orange-600 h-full w-[65%]"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white mb-1">Human-in-the-loop v2.0</p>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full w-[85%]"></div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
