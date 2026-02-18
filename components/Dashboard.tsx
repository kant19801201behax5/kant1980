
import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
// Removed unused askOracleAboutData import
import { extractDataFromImage } from '../services/geminiService';
import { ExtractionResult, ProcessingMode, UsageStats, AppView, ExportFormat } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
  onReportError: (err: string) => void;
  tier: 'Free' | 'Pro' | 'Enterprise';
}

export const Dashboard: React.FC<DashboardProps> = ({ setView, onReportError, tier }) => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [extractResult, setExtractResult] = useState<ExtractionResult | null>(null);
  const [mode, setMode] = useState<ProcessingMode>(ProcessingMode.INVOICE);
  
  const [usage, setUsage] = useState<UsageStats>({ used: 7, limit: tier === 'Free' ? 10 : 1000, tier });
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'done'>('idle');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Added handleSync implementation to fix "Cannot find name 'handleSync'" error
  const handleSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => setSyncStatus('done'), 1500);
    setTimeout(() => setSyncStatus('idle'), 3000);
  };

  const handleFileExtraction = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (usage.used >= usage.limit) {
      setError("QUOTA_HALT: Capacity threshold reached.");
      return;
    }

    setLoading(true);
    setStatus('ISOLATING PAYLOAD...');
    setError(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const resultData = reader.result as string;
      const base64 = resultData.split(',')[1];
      
      try {
        const data = await extractDataFromImage(base64, file.type, mode);
        // Transform service result to include ID and Date for history
        const finalResult: ExtractionResult = {
          ...data,
          id: Math.random().toString(36).substr(2, 9),
          date: new Date().toLocaleDateString()
        };
        setExtractResult(finalResult);
        setUsage(prev => ({ ...prev, used: prev.used + 1 }));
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

    if (format === '1C_XML' && tier !== 'Enterprise') {
      onReportError("TIER_RESTRICTION: 1C/ERP XML export requires Enterprise Node.");
      return;
    }
    if ((format === 'EXCEL' || format === 'CSV') && tier === 'Free') {
      onReportError("TIER_RESTRICTION: Tabular export requires Professional Tier.");
      return;
    }

    if (format === 'PDF') {
      const doc = new jsPDF() as any;
      doc.setFontSize(22);
      doc.text('PHOENIX AI - DATA MANIFEST', 14, 20);
      const tableData = extractResult.items.map(item => [item.name, item.article, `${item.qty} ${item.unit}`, `$${item.price.toFixed(2)}`]);
      doc.autoTable({ startY: 55, head: [['Nomenclature', 'SKU/Article', 'Quantity', 'Unit Value']], body: tableData });
      doc.save(`PHX_${extractResult.client}.pdf`);
    } else {
      // Logic for CSV/Excel/1C would trigger here
      console.log(`Executing ${format} Relay...`);
      setSyncStatus('syncing');
      setTimeout(() => setSyncStatus('done'), 1500);
      setTimeout(() => setSyncStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Console Nav */}
      <div className="flex flex-col lg:flex-row items-center justify-between glass border border-white/10 rounded-[2rem] p-4 px-10">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-orange-600/10 rounded-full border border-orange-600/20">
             <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">Node: {tier}</span>
          </div>
          <div className="flex gap-4">
            {Object.values(ProcessingMode).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${mode === m ? 'bg-orange-600 text-white' : 'text-slate-500'}`}>{m}</button>
            ))}
          </div>
        </div>
        <button onClick={() => setView(AppView.PROFILE)} className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded-lg text-[9px] font-black uppercase text-white transition-all">Command Center</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase">Gate Access</h2>
            <div onClick={() => !loading && fileInputRef.current?.click()} className={`border-2 border-dashed rounded-[2rem] p-12 text-center transition-all cursor-pointer flex flex-col items-center gap-5 ${loading ? 'border-slate-800 opacity-50' : 'border-slate-800 hover:border-orange-500/50'}`}>
              <input type="file" ref={fileInputRef} onChange={handleFileExtraction} className="hidden" accept="image/*,application/pdf" />
              <div className="w-16 h-16 bg-orange-600/10 text-orange-500 rounded-2xl flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></div>
              <p className="font-black text-white text-lg tracking-tight">Ingest Load</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="glass border border-white/10 rounded-[2.5rem] p-10 min-h-[600px] shadow-2xl">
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

                {/* Export Control Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
                   {(['PDF', 'EXCEL', 'CSV', '1C_XML'] as ExportFormat[]).map(fmt => (
                     <button 
                       key={fmt} 
                       onClick={() => handleExport(fmt)}
                       className={`p-6 rounded-2xl border flex flex-col items-center gap-3 transition-all active:scale-95 ${
                         fmt === '1C_XML' && tier !== 'Enterprise' ? 'opacity-30 border-white/5' : 'border-white/10 bg-white/5 hover:bg-orange-600 hover:border-orange-600'
                       }`}
                     >
                       <span className="text-[10px] font-black uppercase tracking-widest">{fmt}</span>
                       {fmt === '1C_XML' && tier !== 'Enterprise' && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
                     </button>
                   ))}
                </div>

                <div className="flex gap-4">
                  <button onClick={handleSync} className="flex-1 bg-white text-slate-950 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-xl">
                    {syncStatus === 'syncing' ? 'Relaying...' : 'Sync Gateway'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full opacity-10">
                <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <p className="text-4xl font-black uppercase italic tracking-tighter mt-8">Ready for Intake</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};