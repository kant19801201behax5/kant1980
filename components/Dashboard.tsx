
import React, { useState, useRef, useEffect } from 'react';
import { extractDataFromImage, askOracleAboutData } from '../services/geminiService';
import { ExtractionResult, ProcessingMode, UsageStats } from '../types';

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [extractResult, setExtractResult] = useState<ExtractionResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [mode, setMode] = useState<ProcessingMode>(ProcessingMode.INVOICE);
  
  // Commercial Logic
  const [usage, setUsage] = useState<UsageStats>({ used: 7, limit: 10, tier: 'Free' });

  // AI Agent Logic
  const [oracleQuery, setOracleQuery] = useState('');
  const [oracleResponse, setOracleResponse] = useState<string | null>(null);
  const [oracleLoading, setOracleLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileExtraction = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (usage.used >= usage.limit) {
      setError("QUOTA EXCEEDED: Please upgrade to Professional tier to continue processing.");
      return;
    }

    setLoading(true);
    setStatus(`PHOENIX ${mode.toUpperCase()} ENGINE ACTIVE...`);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const resultData = reader.result as string;
      const base64 = resultData.split(',')[1];
      setPreview(resultData);
      
      try {
        setStatus('DECRYPTING INDUSTRIAL ARTIFACTS...');
        const data = await extractDataFromImage(base64, file.type, mode);
        setExtractResult(data);
        setUsage(prev => ({ ...prev, used: prev.used + 1 }));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
        setStatus('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAskOracle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oracleQuery.trim() || !extractResult) return;

    setOracleLoading(true);
    try {
      const response = await askOracleAboutData(oracleQuery, extractResult);
      setOracleResponse(response);
    } catch (err) {
      console.error(err);
    } finally {
      setOracleLoading(false);
    }
  };

  const getModeColor = (m: ProcessingMode) => {
    switch(m) {
      case ProcessingMode.BLUEPRINT: return 'blue';
      case ProcessingMode.RECONCILIATION: return 'purple';
      default: return 'orange';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Strategic Integration Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between glass border border-white/10 rounded-[2rem] p-4 md:px-10 gap-6">
        <div className="flex items-center gap-6 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <div className="flex items-center gap-2 px-4 py-2 bg-orange-600/10 rounded-full border border-orange-600/20 shadow-lg">
             <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 whitespace-nowrap">Extraction Mode</span>
          </div>
          <div className="flex items-center gap-4">
            {Object.values(ProcessingMode).map((m) => {
              const color = getModeColor(m);
              const isActive = mode === m;
              return (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                    isActive 
                    ? `bg-${color}-600 text-white shadow-xl shadow-${color}-600/30` 
                    : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Usage Quota Widget */}
        <div className="flex items-center gap-6 border-l border-white/5 pl-6">
           <div className="text-right">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Balance: {usage.tier} Tier</p>
              <div className="flex items-center gap-3 mt-1">
                 <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-orange-500 transition-all duration-1000" 
                      style={{ width: `${(usage.used / usage.limit) * 100}%` }}
                    ></div>
                 </div>
                 <span className="text-[10px] font-black text-white">{usage.used}/{usage.limit}</span>
              </div>
           </div>
           <button className="bg-white/5 hover:bg-orange-600 px-4 py-2 rounded-lg text-[9px] font-black uppercase text-white transition-all border border-white/10">Upgrade</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${getModeColor(mode)}-600/5 rounded-full blur-3xl transition-colors`}></div>
            
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
              <span className={`w-3 h-3 rounded-full animate-pulse bg-${getModeColor(mode)}-500`}></span>
              Industrial Feed
            </h2>
            
            <div 
              onClick={() => !loading && fileInputRef.current?.click()} 
              className={`border-2 border-dashed rounded-[2rem] p-12 text-center transition-all cursor-pointer flex flex-col items-center gap-5 ${
                loading ? 'border-slate-800 opacity-50' : `border-slate-800 hover:border-${getModeColor(mode)}-500/50 hover:bg-${getModeColor(mode)}-500/5`
              }`}
            >
              <input type="file" ref={fileInputRef} onChange={handleFileExtraction} className="hidden" accept="image/*,application/pdf" />
              <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center transition-all group-hover:scale-110 shadow-inner ${
                mode === ProcessingMode.BLUEPRINT ? 'bg-blue-600/10 text-blue-500' : mode === ProcessingMode.RECONCILIATION ? 'bg-purple-600/10 text-purple-500' : 'bg-orange-600/10 text-orange-500'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
              </div>
              <div>
                <p className="font-black text-white text-lg tracking-tight">Ingest File</p>
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">
                  {mode === ProcessingMode.BLUEPRINT ? 'Engineering Drawing' : 'Commercial Invoice / RFQ'}
                </p>
              </div>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">System Halt</p>
                <p className="text-[11px] text-red-400 leading-relaxed font-medium">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="mt-3 text-[9px] font-black text-red-500 hover:underline uppercase"
                >
                  Dismiss Warning
                </button>
              </div>
            )}

            {loading && (
              <div className="mt-10 p-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center gap-6">
                <div className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${
                  mode === ProcessingMode.BLUEPRINT ? 'border-blue-500' : mode === ProcessingMode.RECONCILIATION ? 'border-purple-500' : 'border-orange-500'
                }`}></div>
                <p className={`text-[10px] font-black uppercase tracking-[0.3em] text-${getModeColor(mode)}-500 animate-pulse text-center leading-relaxed`}>
                  {status}
                </p>
              </div>
            )}

            {preview && !loading && (
              <div className="mt-10 animate-in slide-in-from-bottom-4 duration-700">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-1 h-1 bg-slate-500 rounded-full"></span> Neural Scan Origin
                </p>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 relative group cursor-zoom-in">
                  <img src={preview} className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" alt="Source" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                </div>
              </div>
            )}
          </div>
          
          {/* AI Oracle Agent Sidebar (Sticky when data available) */}
          {extractResult && (
            <div className="glass border border-orange-500/20 rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-left-4 duration-500">
               <h3 className="text-xl font-black mb-6 flex items-center gap-3 uppercase text-orange-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
                  Phoenix Oracle
               </h3>
               <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4">Autonomous Data Auditor</p>
               
               <div className="bg-slate-950/50 rounded-2xl p-4 mb-6 min-h-[120px] max-h-[300px] overflow-y-auto border border-white/5">
                  {oracleResponse ? (
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">{oracleResponse}</p>
                  ) : oracleLoading ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-8">
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"></div>
                        <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce delay-75"></div>
                        <div className="w-1 h-1 bg-orange-500 rounded-full animate-bounce delay-150"></div>
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Interrogating Schema...</p>
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-600 font-bold text-center uppercase py-8 opacity-40">Ask me anything about this document's logic.</p>
                  )}
               </div>

               <form onSubmit={handleAskOracle} className="relative">
                  <input 
                    type="text" 
                    value={oracleQuery}
                    onChange={(e) => setOracleQuery(e.target.value)}
                    placeholder="Verify line item 4..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-orange-500 transition-all pr-12"
                  />
                  <button 
                    type="submit"
                    disabled={oracleLoading || !oracleQuery.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white hover:bg-orange-500 transition-colors disabled:opacity-50"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </button>
               </form>
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-8">
          <div className="glass border border-white/10 rounded-[2.5rem] p-10 min-h-[700px] shadow-2xl relative overflow-hidden">
            {!extractResult ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-40 h-40 bg-white/[0.01] rounded-[4rem] border border-white/5 flex items-center justify-center mb-10 rotate-12 animate-pulse-soft">
                   <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-slate-800 opacity-40"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <h3 className="text-4xl font-black mb-3 uppercase tracking-tighter text-slate-800">Phoenix Idle</h3>
                <p className="text-lg max-w-sm leading-relaxed text-slate-600 font-medium">System optimized for high-velocity industrial synthesis. Feed document to initialize.</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-right-12 duration-700">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`text-[10px] font-black uppercase tracking-widest text-${getModeColor(mode)}-500 bg-${getModeColor(mode)}-500/10 px-4 py-1.5 rounded-full border border-${getModeColor(mode)}-500/20`}>
                        {extractResult.doc_type}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white/5 px-4 py-1.5 rounded-full italic border border-white/5">
                        MOD: {extractResult.metadata.mode}
                      </span>
                    </div>
                    <h3 className="text-5xl font-black text-white tracking-tighter mb-2">{extractResult.client}</h3>
                    <p className="text-xs text-slate-500 font-medium font-mono uppercase tracking-widest">PHX-HASH-{Math.random().toString(16).substring(7).toUpperCase()}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Aggregate Valuation</p>
                    <p className="text-7xl font-black text-white leading-none tracking-tighter">
                      <span className={`text-${getModeColor(mode)}-500 italic mr-1`}>$</span>{extractResult.total_sum.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>

                {/* Intelligent Analysis Banner */}
                {extractResult.analysis && (
                  <div className={`mb-10 p-8 rounded-[2rem] border-2 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 transition-all animate-in zoom-in-95 duration-500 shadow-2xl ${
                    extractResult.analysis.risk_level === 'high' ? 'bg-red-500/5 border-red-500/20 text-red-500 shadow-red-500/5' :
                    extractResult.analysis.risk_level === 'medium' ? 'bg-orange-500/5 border-orange-500/20 text-orange-500 shadow-orange-500/5' :
                    'bg-green-500/5 border-green-500/20 text-green-500 shadow-green-500/5'
                  }`}>
                    <div className="flex items-center gap-6">
                       <div className={`w-5 h-5 rounded-full animate-ping ${
                         extractResult.analysis.risk_level === 'high' ? 'bg-red-500' :
                         extractResult.analysis.risk_level === 'medium' ? 'bg-orange-500' :
                         'bg-green-500'
                       }`}></div>
                       <div>
                         <span className="text-xs font-black uppercase tracking-[0.3em]">Heuristic Audit: {extractResult.analysis.risk_level} Risk</span>
                         <p className="text-[10px] font-bold opacity-70 mt-1 uppercase tracking-widest">Price Variance: {extractResult.analysis.price_variance || 'Nominal Range'}</p>
                       </div>
                    </div>
                    {extractResult.analysis.missing_elements.length > 0 && (
                      <div className="flex flex-wrap gap-2 justify-center">
                        {extractResult.analysis.missing_elements.map((el, i) => (
                          <span key={i} className="text-[9px] font-black bg-white/5 px-4 py-1.5 rounded-lg border border-white/5 uppercase">MISSING: {el}</span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Industrial Table */}
                <div className="overflow-x-auto mb-12">
                  <table className="w-full text-left border-collapse">
                    <thead className="text-[10px] uppercase font-black text-slate-500 border-b border-white/5">
                      <tr>
                        <th className="pb-8 pr-4">Nomenclature & Confidence</th>
                        <th className="pb-8 pr-4">SKU / Article</th>
                        <th className="pb-8 text-right pr-4">Units</th>
                        <th className="pb-8 text-right">Unit Val</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {extractResult.items.map((item, i) => (
                        <tr key={i} className="group hover:bg-white/[0.02] transition-all duration-300">
                          <td className="py-8 pr-4">
                            <div className="flex items-start gap-4">
                              <span className="text-[10px] font-black text-slate-700 mt-1">{(i+1).toString().padStart(2, '0')}</span>
                              <div>
                                <p className="font-black text-slate-200 text-sm leading-none group-hover:text-white transition-colors mb-3">{item.name}</p>
                                {item.confidence !== undefined && (
                                  <div className="flex items-center gap-3">
                                    <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                                      <div className={`h-full transition-all duration-1000 shadow-[0_0_8px_currentColor] ${item.confidence > 0.9 ? 'bg-green-500' : 'bg-orange-500'}`} style={{ width: `${item.confidence * 100}%` }}></div>
                                    </div>
                                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-tighter">CONF: {(item.confidence * 100).toFixed(0)}%</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-8 pr-4 font-mono text-[11px] font-bold text-orange-500/60 tracking-tighter uppercase">{item.article}</td>
                          <td className="py-8 text-right pr-4">
                            <span className="text-base font-black text-slate-300">{item.qty}</span>
                            <span className="text-[10px] text-slate-600 font-black ml-2 uppercase tracking-tighter">{item.unit}</span>
                          </td>
                          <td className="py-8 text-right font-black text-white text-lg tracking-tighter">
                            {item.price.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Insight & Latency */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                   <div className="p-8 glass rounded-[2.5rem] border border-white/5 flex flex-col justify-between group">
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-600 tracking-[0.3em] mb-4 flex items-center gap-2">
                           <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`text-${getModeColor(mode)}-500`}><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>
                           Heuristic Verification
                        </p>
                        <p className="text-sm text-slate-400 leading-relaxed font-bold italic opacity-80 group-hover:opacity-100 transition-opacity">
                          "{extractResult.verification_notes}"
                        </p>
                      </div>
                   </div>
                   
                   <div className="p-8 bg-slate-900/60 border border-white/5 rounded-[2.5rem] flex flex-col justify-center gap-6">
                      <div className="flex justify-between items-end border-b border-white/5 pb-4">
                         <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Latency</span>
                         <span className="text-xs font-black text-green-500 tracking-tighter">{extractResult.metadata.processingTimeMs} MS / HIGH-PRIORITY</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black text-slate-600 uppercase tracking-widest">
                         <span>Compliance: ISO 27001 Ready</span>
                         <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            Secure
                         </span>
                      </div>
                   </div>
                </div>

                {/* Global Actions */}
                <div className="flex flex-wrap gap-5">
                  <button className="flex-1 min-w-[200px] bg-white text-slate-950 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-2xl hover:scale-[1.02] active:scale-95">
                    Sync to Enterprise ERP
                  </button>
                  <button className={`flex-1 min-w-[200px] bg-${getModeColor(mode)}-600 text-white py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-${getModeColor(mode)}-500 transition-all shadow-2xl shadow-${getModeColor(mode)}-600/30 hover:scale-[1.02] active:scale-95`}>
                    Archive & Notify Team
                  </button>
                  <button className="flex-1 min-w-[200px] glass border border-white/10 text-white py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    Raw JSON
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
