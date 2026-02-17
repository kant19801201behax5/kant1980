
import React, { useState, useRef, useEffect } from 'react';
import { extractDataFromImage } from '../services/geminiService';
import { PartItem, ExtractionResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [editableItems, setEditableItems] = useState<PartItem[]>([]);
  const [history, setHistory] = useState<ExtractionResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load History from Local Storage (Simulating Industrial DB)
  useEffect(() => {
    const saved = localStorage.getItem('phoenix_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  useEffect(() => {
    if (result) {
      setEditableItems(result.items);
      // Persist to history if not already there
      const isDuplicate = history.some(h => h.client === result.client && h.total_sum === result.total_sum);
      if (!isDuplicate) {
        const newHistory = [result, ...history].slice(0, 10);
        setHistory(newHistory);
        localStorage.setItem('phoenix_history', JSON.stringify(newHistory));
      }
    }
  }, [result]);

  const handleItemChange = (index: number, field: keyof PartItem, value: string | number) => {
    const updated = [...editableItems];
    updated[index] = { ...updated[index], [field]: value };
    setEditableItems(updated);
  };

  const calculatedTotal = editableItems.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const sumDiscrepancy = result ? Math.abs(calculatedTotal - result.total_sum) > 0.01 : false;

  const processFile = async (file: File) => {
    setError(null);
    setResult(null);
    setLoading(true);
    setStatus('Initializing Pre-processing...');

    const reader = new FileReader();
    reader.onloadend = async () => {
      const resultData = reader.result as string;
      const base64 = resultData.split(',')[1];
      setPreview(resultData);
      
      try {
        setStatus('Scanning Industrial Grid...');
        const data = await extractDataFromImage(base64, file.type);
        setStatus('Verifying SKU Integrity...');
        setResult(data);
      } catch (err: any) {
        setError(err.message || "Extraction failed.");
      } finally {
        setLoading(false);
        setStatus('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const clearHistory = () => {
    localStorage.removeItem('phoenix_history');
    setHistory([]);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* SIDEBAR: INPUT & HISTORY */}
      <div className="lg:col-span-4 space-y-6">
        <div className="glass border border-white/10 rounded-2xl p-6 shadow-2xl">
          <h2 className="text-xl font-black mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            Ingestion Engine
          </h2>
          
          <div 
            onClick={() => !loading && fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all group ${
              loading ? 'opacity-50 cursor-not-allowed border-slate-700' : 'border-slate-700 hover:border-orange-500/50 hover:bg-white/5 cursor-pointer'
            }`}
          >
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,application/pdf" disabled={loading} />
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-orange-500 mx-auto mb-3 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
            <p className="font-bold text-sm text-white">Upload New RFQ / Invoice</p>
            <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest font-black">Industrial Multi-Page Enabled</p>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <p className="text-xs text-red-500 font-bold mb-1">Error Detected</p>
              <p className="text-[10px] text-red-400 leading-tight">{error}</p>
            </div>
          )}

          {preview && (
            <div className="mt-6 animate-in slide-in-from-bottom-2">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                {loading && (
                  <div className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center backdrop-blur-md p-6 text-center">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-8 shadow-orange-500/30 shadow-2xl"></div>
                    <p className="text-[11px] font-black text-orange-500 uppercase tracking-[0.4em] mb-2">{status}</p>
                    <p className="text-[9px] text-slate-500 italic">Analysis Loop v4.2 Active</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* PROJECT HISTORY (Simulated Production Storage) */}
        <div className="glass border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Persistence Log</h3>
            {history.length > 0 && (
              <button onClick={clearHistory} className="text-[9px] text-red-500 font-bold hover:underline">Clear History</button>
            )}
          </div>
          <div className="space-y-3">
            {history.length === 0 ? (
              <p className="text-xs text-slate-600 italic">No recent industrial extractions found.</p>
            ) : (
              history.map((h, i) => (
                <div 
                  key={i} 
                  onClick={() => !loading && setResult(h)}
                  className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-orange-500/30 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-bold text-slate-200 truncate pr-2">{h.client || 'Unknown Client'}</p>
                    <p className="text-[10px] font-black text-orange-500">{h.total_sum.toFixed(0)}</p>
                  </div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{h.doc_type}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MAIN PANEL: DATA VERIFICATION */}
      <div className="lg:col-span-8 space-y-6">
        <div className="glass border border-white/10 rounded-2xl p-6 min-h-[600px] flex flex-col shadow-2xl relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-white">Review & Reconciliation</h2>
              <p className="text-xs text-slate-500">Phoenix Industrial Intel: High-precision extraction complete.</p>
            </div>
            {result && (
              <div className="flex gap-4 items-center">
                 <div className={`px-3 py-1 rounded text-[10px] font-black uppercase border animate-pulse ${sumDiscrepancy ? 'bg-red-500/10 border-red-500/30 text-red-500' : 'bg-green-500/10 border-green-500/30 text-green-500'}`}>
                   {sumDiscrepancy ? 'Audit Required' : 'Audit Passed'}
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-black">Final Sum</p>
                    <p className="text-2xl font-black text-white">{calculatedTotal.toFixed(2)}</p>
                 </div>
              </div>
            )}
          </div>

          {!result && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-600 opacity-30">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mb-6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              <p className="font-black uppercase tracking-[0.5em] text-[10px]">Awaiting Industrial Source</p>
            </div>
          )}

          {result && (
            <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="overflow-x-auto border border-white/5 rounded-xl bg-slate-950/50 shadow-inner">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-[10px] uppercase font-black text-slate-500 bg-slate-900/50 border-b border-white/5">
                      <th className="py-5 px-6">Description / Technical Specs</th>
                      <th className="py-5 px-6">Article / SKU</th>
                      <th className="py-5 px-6 text-center">Quantity</th>
                      <th className="py-5 px-6 text-right">Unit Price</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-white/5">
                    {editableItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.03] group transition-all">
                        <td className="py-2 px-2">
                          <textarea 
                            rows={1}
                            value={item.name} 
                            onChange={(e) => handleItemChange(idx, 'name', e.target.value)}
                            className="w-full bg-transparent border-none focus:ring-1 focus:ring-orange-500/50 rounded px-4 py-3 text-slate-200 resize-none text-xs leading-relaxed"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <input 
                            value={item.article} 
                            onChange={(e) => handleItemChange(idx, 'article', e.target.value)}
                            className="w-full bg-transparent border-none focus:ring-1 focus:ring-orange-500/50 rounded px-4 py-3 text-slate-400 font-mono text-[11px] tracking-tight uppercase"
                          />
                        </td>
                        <td className="py-2 px-2 text-center w-24">
                          <input 
                            type="number"
                            value={item.qty} 
                            onChange={(e) => handleItemChange(idx, 'qty', parseFloat(e.target.value) || 0)}
                            className="w-full bg-transparent border-none focus:ring-1 focus:ring-orange-500/50 rounded px-2 py-3 text-white font-black text-center"
                          />
                          <p className="text-[9px] text-slate-600 uppercase font-black">{item.unit}</p>
                        </td>
                        <td className="py-2 px-2 text-right w-28">
                          <input 
                            type="number"
                            value={item.price} 
                            onChange={(e) => handleItemChange(idx, 'price', parseFloat(e.target.value) || 0)}
                            className="w-full bg-transparent border-none focus:ring-1 focus:ring-orange-500/50 rounded px-4 py-3 text-orange-500 font-black text-right"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {result.verification_notes && (
                <div className={`mt-6 p-4 rounded-xl flex items-start gap-4 border transition-all ${sumDiscrepancy ? 'bg-red-500/5 border-red-500/20' : 'bg-orange-500/5 border-orange-500/20'}`}>
                  <div className={`w-8 h-8 rounded-full flex-none flex items-center justify-center font-black ${sumDiscrepancy ? 'bg-red-500/20 text-red-500' : 'bg-orange-500/20 text-orange-500'}`}>!</div>
                  <div>
                    <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${sumDiscrepancy ? 'text-red-500' : 'text-orange-500'}`}>Verification Intelligence Log</p>
                    <p className="text-xs text-slate-400 leading-relaxed italic">"{result.verification_notes}"</p>
                  </div>
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  className="bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-orange-600/20 active:scale-95 group"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  Sync to ERP Cloud
                </button>
                <button 
                  className="border border-white/10 hover:bg-white/5 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all text-slate-300"
                >
                  <span className="text-orange-500 font-black">1C</span> / <span className="text-blue-500 font-black">SAP</span> Direct
                </button>
                <button 
                  className="border border-white/10 hover:bg-white/5 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all text-slate-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                  Export Local CSV
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
