
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  openSupport: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView, openSupport }) => {
  return (
    <nav className="fixed top-0 w-full z-[100] glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer group active:scale-95 transition-transform" 
        onClick={() => setView(AppView.LANDING)}
      >
        <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform shadow-lg shadow-orange-600/20">
          P
        </div>
        <span className="text-xl font-bold tracking-tight text-white uppercase italic">PHOENIX <span className="text-orange-500">SYSTEM</span></span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest">
        <button 
          onClick={() => setView(AppView.LANDING)}
          className={`hover:text-white transition-colors py-2 ${currentView === AppView.LANDING ? 'text-orange-500' : 'text-slate-500'}`}
        >
          Intelligence
        </button>
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className={`hover:text-white transition-colors py-2 ${currentView === AppView.DASHBOARD ? 'text-orange-500' : 'text-slate-500'}`}
        >
          Console
        </button>
        <button 
          onClick={() => setView(AppView.PRICING)}
          className={`hover:text-white transition-colors py-2 ${currentView === AppView.PRICING ? 'text-orange-500' : 'text-slate-500'}`}
        >
          Commercial
        </button>
        <button 
          onClick={() => setView(AppView.MARKETING_STUDIO)}
          className={`hover:text-white transition-colors py-2 ${currentView === AppView.MARKETING_STUDIO ? 'text-orange-500' : 'text-slate-500'}`}
        >
          Studio
        </button>
        <button 
          onClick={() => setView(AppView.API_DOCS)}
          className={`hover:text-white transition-colors py-2 ${currentView === AppView.API_DOCS ? 'text-orange-500' : 'text-slate-500'}`}
        >
          Compliance
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={openSupport}
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-slate-400 hover:text-white transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
          <span className="text-[9px] font-black uppercase tracking-widest">Support</span>
        </button>
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2.5 rounded-full text-xs font-black text-white transition-all hover:scale-105 active:scale-95"
        >
          Client Login
        </button>
      </div>
    </nav>
  );
};
