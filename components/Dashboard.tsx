
import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { extractDataFromImage, askOracleAboutData, OracleResponse } from '../services/geminiService';
import { ExtractionResult, ProcessingMode, AppView, ExportFormat, UserProfile } from '../types';

interface Message {
  role: 'user' | 'oracle';
  content: string;
  sources?: { title: string; uri: string }[];
}

interface DashboardProps {
  user: UserProfile;
  setView: (view: AppView) => void;
  onReportError: (err: string) => void;
  onExtractionComplete: (result: ExtractionResult) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, setView, onReportError, onExtractionComplete }) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [extractResult, setExtractResult] = useState<ExtractionResult | null>(null);
  const [mode, setMode] = useState<ProcessingMode>(ProcessingMode.INVOICE);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'done'>('idle');
  
  // Oracle State
  const [oracleQuery, setOracleQuery] = useState('');
  const [oracleMessages, setOracleMessages] = useState<Message[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [useSearch, setUseSearch] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const oracleEndRef = useRef<HTMLDivElement>(null);

  // Human-readable labels for each processing mode
  const MODE_LABELS: Record<ProcessingMode, string> = {
    [ProcessingMode.INVOICE]:       'Invoice',
    [ProcessingMode.BLUEPRINT]:     'Blueprint',
    [ProcessingMode.RECONCILIATION]: 'Reconciliation',
  };

  // Allowed MIME types — whitelist only safe document formats
  const ALLOWED_TYPES = new Set([
    'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/tiff',
    'application/pdf'
  ]);
  const MAX_FILE_SIZE_MB = 10;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const hasCredits = user.creditsUsed < user.creditsLimit;

  const scrollToBottom = () => {
    oracleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => setSyncStatus('done'), 1500);
    setTimeout(() => setSyncStatus('idle'), 3000);
  };

  const handleOracleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oracleQuery.trim() || !extractResult || isSearching) return;

    const userMsg = oracleQuery;
    setOracleQuery('');
    setOracleMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsSearching(true);

    try {
      const response = await askOracleAboutData(userMsg, extractResult, useSearch);
      setOracleMessages(prev => [...prev, { 
        role: 'oracle', 
        content: response.text, 
        sources: response.sources 
      }]);
      setTimeout(scrollToBottom, 100);
    } catch (err) {
      onReportError("AI Assistant error. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleFileExtraction = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset input so same file can be re-uploaded after error
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!file) return;

    // Guard: prevent double-submit
    if (loading) return;

    // Guard: credit limit
    if (!hasCredits) {
      setError("No credits remaining. Please upgrade your plan.");
      return;
    }

    // Guard: file type — check real MIME type (not just extension)
    if (!ALLOWED_TYPES.has(file.type)) {
      setError(`File type '${file.type || 'unknown'}' is not supported. Please upload a JPEG, PNG, WEBP, GIF, TIFF, or PDF.`);
      return;
    }

    // Guard: file size
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Maximum size is ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    setLoading(true);
    setStatus('Analyzing document...');
    setError(null);
    setOracleMessages([]);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const resultData = reader.result as string;
      const base64 = resultData.split(',')[1];
      
      try {
        const data = await extractDataFromImage(base64, file.type, mode);
        const finalResult: ExtractionResult = {
          ...data,
          id: Math.random().toString(36).slice(2, 11),
          date: new Date().toLocaleDateString()
        };
        setExtractResult(finalResult);
        onExtractionComplete(finalResult);
      } catch (err: any) {
        setError(err.message || "SYSTEM_FAILURE");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExport = (format: ExportFormat) => {
    if (!extractResult) return;
    const tier = user.subscription.tier;

    if (format === '1C_XML' && tier !== 'Enterprise') {
      onReportError("Enterprise plan required for 1C/ERP XML export.");
      return;
    }
    if ((format === 'EXCEL' || format === 'CSV') && tier === 'Free') {
      onReportError("Professional plan required for Excel/CSV export.");
      return;
    }

    if (format === 'PDF') {
      const doc = new jsPDF() as any;
      doc.setFontSize(22);
      doc.text('Phoenix AI — Extracted Document Data', 14, 20);
      const tableData = extractResult.items.map(item => [item.name, item.article, `${item.qty} ${item.unit}`, `$${item.price.toFixed(2)}`]);
      doc.autoTable({ startY: 55, head: [['Nomenclature', 'SKU/Article', 'Quantity', 'Unit Value']], body: tableData });
      doc.save(`PHX_${extractResult.client}.pdf`);
    } else {
      setSyncStatus('syncing');
      setTimeout(() => setSyncStatus('done'), 1500);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Console Nav */}
      <div className="flex flex-col lg:flex-row items-center justify-between glass border border-white/10 rounded-[2rem] p-4 px-10">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 px-4 py-2 bg-slate-900 rounded-full border border-white/5">
             <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest">Credits Used</span>
                <span className={`text-[10px] font-black uppercase ${hasCredits ? 'text-orange-500' : 'text-red-500'}`}>
                  {user.creditsUsed} / {user.creditsLimit}
                </span>
             </div>
             <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all ${hasCredits ? 'bg-orange-500' : 'bg-red-500'}`}
                  style={{ width: `${(user.creditsUsed / user.creditsLimit) * 100}%` }}
                ></div>
             </div>
          </div>
          <div className="flex gap-4">
            {Object.values(ProcessingMode).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${mode === m ? 'bg-orange-600 text-white' : 'text-slate-500 hover:text-white'}`}>{MODE_LABELS[m]}</button>
            ))}
          </div>
        </div>
        <button onClick={() => setView(AppView.PROFILE)} className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded-lg text-[9px] font-black uppercase text-white transition-all">My Account</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase">Upload Document</h2>
            
            {!hasCredits ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-[2rem] p-10 text-center space-y-6 animate-pulse">
                <p className="text-red-500 font-black text-xs uppercase tracking-widest leading-relaxed">Credits depleted. Upgrade to continue scanning.</p>
                <button
                  onClick={() => setView(AppView.PRICING)}
                  className="w-full py-4 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest"
                >
                  Upgrade Plan
                </button>
              </div>
            ) : (
              <div onClick={() => !loading && fileInputRef.current?.click()} className={`border-2 border-dashed rounded-[2rem] p-12 text-center transition-all flex flex-col items-center gap-5 ${loading ? 'border-slate-800 opacity-50 cursor-not-allowed' : 'border-slate-800 hover:border-orange-500/50 cursor-pointer'}`}>
                <input type="file" ref={fileInputRef} onChange={handleFileExtraction} className="hidden" disabled={loading} accept="image/jpeg,image/png,image/webp,image/gif,image/tiff,application/pdf" />
                <div className="w-16 h-16 bg-orange-600/10 text-orange-500 rounded-2xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                </div>
                <p className="font-black text-white text-lg tracking-tight">Upload Document</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest italic">1 credit per operation</p>
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">PDF · JPG · PNG · WEBP · max 10MB</p>
              </div>
            )}
            
            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                 <p className="text-[9px] font-black text-red-500 uppercase">{error}</p>
              </div>
            )}
          </div>

          {extractResult && (
            <div className={`glass border rounded-[2.5rem] p-8 shadow-2xl transition-all duration-500 ${useSearch ? 'border-blue-500/50 shadow-blue-500/10' : 'border-white/10'}`}>
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-black text-white uppercase italic tracking-tighter">AI Assistant</h2>
                 <div className="flex items-center gap-2">
                    <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Web Search</span>
                    {user.subscription.tier === 'Free' ? (
                      <div
                        title="Web Search requires Pro or Enterprise plan"
                        className="flex items-center gap-1.5 px-2 py-1 bg-white/5 border border-white/10 rounded-full cursor-not-allowed"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-600"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <span className="text-[7px] font-black uppercase text-slate-600">Pro+</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => setUseSearch(!useSearch)}
                        title={useSearch ? 'Disable web search' : 'Enable web search'}
                        className={`w-8 h-4 rounded-full relative transition-all ${useSearch ? 'bg-blue-600' : 'bg-slate-800'}`}
                      >
                        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${useSearch ? 'translate-x-[18px]' : 'translate-x-0.5'}`}></div>
                      </button>
                    )}
                 </div>
               </div>

               <div className="h-[300px] overflow-y-auto mb-6 pr-2 space-y-4 custom-scrollbar">
                  {oracleMessages.length === 0 ? (
                    <p className="text-[10px] text-slate-600 font-black uppercase text-center mt-20 opacity-30">Ask a question about your document...</p>
                  ) : (
                    oracleMessages.map((msg, i) => (
                      <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl text-[11px] font-medium leading-relaxed ${
                          msg.role === 'user' ? 'bg-orange-600 text-white' : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}>
                          {msg.content}
                          {msg.sources && msg.sources.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                               <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Sources:</p>
                               <div className="flex flex-wrap gap-2">
                                 {msg.sources.map((s, idx) => (
                                   <a key={idx} href={s.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[9px] text-blue-400 hover:bg-blue-500/20 transition-all">
                                     <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                     {s.title.length > 15 ? s.title.substring(0, 15) + '...' : s.title}
                                   </a>
                                 ))}
                               </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                  {isSearching && (
                    <div className="flex gap-2 items-center text-blue-500 animate-pulse">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                      <span className="text-[9px] font-black uppercase tracking-widest">Searching...</span>
                    </div>
                  )}
                  <div ref={oracleEndRef} />
               </div>

               <form onSubmit={handleOracleSubmit} className="relative">
                  <input 
                    type="text" 
                    value={oracleQuery}
                    onChange={(e) => setOracleQuery(e.target.value)}
                    placeholder="Ask about your document..."
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-[11px] text-white focus:border-orange-500 outline-none transition-all pr-12"
                  />
                  <button type="submit" className="absolute right-2 top-1.5 w-8 h-8 flex items-center justify-center text-orange-500 hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  </button>
               </form>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className="glass border border-white/10 rounded-[2.5rem] p-10 min-h-[600px] shadow-2xl relative">
            {extractResult ? (
              <div className="animate-in fade-in slide-in-from-right-12">
                <div className="flex justify-between items-end mb-12">
                   <div>
                     <h3 className="text-4xl font-black text-white tracking-tighter mb-2 italic">{extractResult.client}</h3>
                     <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{extractResult.doc_type} // {extractResult.date}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-5xl font-black text-orange-500 italic">${extractResult.total_sum.toLocaleString()}</p>
                   </div>
                </div>

                {/* Data Grid */}
                <div className="mb-12 overflow-x-auto">
                   <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-white/5 text-[9px] text-slate-500 uppercase font-black tracking-widest">
                          <th className="pb-4">Nomenclature</th>
                          <th className="pb-4">Article</th>
                          <th className="pb-4">Qty</th>
                          <th className="pb-4">Unit</th>
                          <th className="pb-4 text-right">Price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {extractResult.items.map((item, idx) => (
                          <tr key={idx} className="border-b border-white/5 group hover:bg-white/[0.02] transition-all">
                            <td className="py-4 text-xs font-bold text-white uppercase">{item.name}</td>
                            <td className="py-4 text-[10px] font-mono text-slate-400">{item.article}</td>
                            <td className="py-4 text-xs font-black text-orange-500">{item.qty}</td>
                            <td className="py-4 text-[9px] font-black text-slate-500 uppercase">{item.unit}</td>
                            <td className="py-4 text-xs font-black text-white text-right">${item.price.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                   </table>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
                   {(['PDF', 'EXCEL', 'CSV', '1C_XML'] as ExportFormat[]).map(fmt => {
                     const tier = user.subscription.tier;
                     const locked =
                       (fmt === '1C_XML' && tier !== 'Enterprise') ||
                       ((fmt === 'EXCEL' || fmt === 'CSV') && tier === 'Free');
                     const requiredTier =
                       fmt === '1C_XML' ? 'Enterprise' :
                       (fmt === 'EXCEL' || fmt === 'CSV') ? 'Pro+' : null;
                     return (
                       <button
                         key={fmt}
                         onClick={() => !locked && handleExport(fmt)}
                         title={locked ? `Requires ${requiredTier} plan` : `Export as ${fmt}`}
                         className={`p-5 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                           locked
                             ? 'opacity-30 border-white/5 cursor-not-allowed bg-white/[0.02]'
                             : 'border-white/10 bg-white/5 hover:bg-orange-600 hover:border-orange-600 active:scale-95'
                         }`}
                       >
                         <span className="text-[10px] font-black uppercase tracking-widest">{fmt}</span>
                         {locked && (
                           <div className="flex flex-col items-center gap-1">
                             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                             <span className="text-[7px] font-black uppercase text-slate-600">{requiredTier}</span>
                           </div>
                         )}
                       </button>
                     );
                   })}
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleSync}
                    disabled={syncStatus === 'syncing'}
                    className="flex-1 bg-white/10 border border-white/10 text-slate-400 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                    {syncStatus === 'syncing' ? 'Syncing...' : syncStatus === 'done' ? '✓ Sync queued' : 'Sync to ERP'}
                  </button>
                  <p className="text-center text-[8px] font-black uppercase tracking-widest text-slate-700">
                    Native ERP sync — Coming Q2 2026 · Use XML export for now
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full opacity-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <p className="text-4xl font-black uppercase italic tracking-tighter mt-8">Ready to Scan</p>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-md rounded-[2.5rem] z-50">
                 <div className="w-16 h-16 border-t-4 border-orange-500 rounded-full animate-spin mb-6"></div>
                 <p className="text-orange-500 font-black text-[10px] uppercase tracking-[0.2em]">{status}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
