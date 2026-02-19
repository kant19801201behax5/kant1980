
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  openSupport: () => void;
  isOwner: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView, openSupport, isOwner }) => {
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
        {isOwner && (
          <button
            onClick={() => setView(AppView.MARKETING_STUDIO)}
            className={`hover:text-white transition-colors py-2 ${currentView === AppView.MARKETING_STUDIO ? 'text-orange-500' : 'text-slate-500'}`}
          >
            Studio
          </button>
        )}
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
        {/* My Account — Personal cabinet */}
        <button
          onClick={() => setView(AppView.PROFILE)}
          className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-[9px] font-black uppercase tracking-widest ${
            currentView === AppView.PROFILE
              ? 'bg-orange-600/20 border-orange-500/50 text-orange-400'
              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          My Account
        </button>
        {isOwner && (
          <button
            onClick={() => setView(AppView.ADMIN_PANEL)}
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-orange-600/10 hover:bg-orange-600/20 rounded-full border border-orange-500/30 text-orange-500 hover:text-orange-400 transition-all text-[9px] font-black uppercase tracking-widest"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            Admin HQ
          </button>
        )}
      </div>
    </nav>
  );
};
