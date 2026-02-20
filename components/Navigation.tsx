
import React, { useState } from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  openSupport: () => void;
  openGuide: () => void;
  isOwner: boolean;
  credits?: { used: number; limit: number };
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView, openSupport, openGuide, isOwner, credits }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (view: AppView) => {
    setView(view);
    setMobileOpen(false);
  };

  const NAV_ITEMS = [
    { view: AppView.LANDING,    label: 'Home' },
    { view: AppView.DASHBOARD,  label: 'Dashboard' },
    { view: AppView.PRICING,    label: 'Pricing' },
    { view: AppView.API_DOCS,   label: 'Docs' },
    ...(isOwner ? [{ view: AppView.MARKETING_STUDIO, label: 'Studio' }] : []),
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[100] glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group active:scale-95 transition-transform"
          onClick={() => navigate(AppView.LANDING)}
        >
          <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform shadow-lg shadow-orange-600/20">
            P
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase italic">PHOENIX <span className="text-orange-500">SYSTEM</span></span>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest">
          {NAV_ITEMS.map(item => (
            <button
              key={item.view}
              onClick={() => navigate(item.view)}
              className={`hover:text-white transition-colors py-2 ${currentView === item.view ? 'text-orange-500' : 'text-slate-500'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop action buttons */}
        <div className="hidden md:flex items-center gap-4">
          {/* Credits indicator */}
          {credits && (
            <div
              title={`${credits.limit - credits.used} credits remaining`}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest ${
                credits.used >= credits.limit
                  ? 'bg-red-600/10 border-red-500/30 text-red-400'
                  : credits.used / credits.limit >= 0.8
                  ? 'bg-orange-600/10 border-orange-500/30 text-orange-400'
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <span>{credits.limit - credits.used} left</span>
            </div>
          )}
          {/* Feature Guide */}
          <button
            onClick={openGuide}
            title="Feature Guide & Plans"
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-slate-400 hover:text-white transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            <span className="text-[9px] font-black uppercase tracking-widest">Guide</span>
          </button>
          <button
            onClick={openSupport}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-slate-400 hover:text-white transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
            <span className="text-[9px] font-black uppercase tracking-widest">Support</span>
          </button>
          <button
            onClick={() => navigate(AppView.PROFILE)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-[9px] font-black uppercase tracking-widest ${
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
              onClick={() => navigate(AppView.ADMIN_PANEL)}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600/10 hover:bg-orange-600/20 rounded-full border border-orange-500/30 text-orange-500 hover:text-orange-400 transition-all text-[9px] font-black uppercase tracking-widest"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              Admin HQ
            </button>
          )}
        </div>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-white/5 transition-all"
          onClick={() => setMobileOpen(prev => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[99] pt-[73px] bg-slate-950/98 backdrop-blur-md md:hidden flex flex-col overflow-y-auto">
          {/* Nav links */}
          <div className="flex flex-col px-5 py-4 gap-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item.view}
                onClick={() => navigate(item.view)}
                className={`text-left py-5 px-5 rounded-2xl text-lg font-black uppercase tracking-widest transition-all ${
                  currentView === item.view
                    ? 'bg-orange-600/10 text-orange-500'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 px-5 pb-10 mt-4 border-t border-white/5 pt-6">
            {/* Mobile credits */}
            {credits && (
              <div className={`flex items-center justify-between px-5 py-4 rounded-2xl border ${
                credits.used >= credits.limit ? 'bg-red-600/10 border-red-500/20' :
                credits.used / credits.limit >= 0.8 ? 'bg-orange-600/10 border-orange-500/20' :
                'bg-white/5 border-white/10'
              }`}>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Scan Credits</span>
                <span className={`text-sm font-black ${credits.used >= credits.limit ? 'text-red-400' : credits.used / credits.limit >= 0.8 ? 'text-orange-400' : 'text-white'}`}>
                  {credits.limit - credits.used} / {credits.limit} remaining
                </span>
              </div>
            )}
            <button
              onClick={() => navigate(AppView.PROFILE)}
              className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              My Account
            </button>
            <button
              onClick={() => { openGuide(); setMobileOpen(false); }}
              className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest text-slate-300 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              Feature Guide
            </button>
            <button
              onClick={() => { openSupport(); setMobileOpen(false); }}
              className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest text-slate-400 hover:bg-white/10 hover:text-white transition-all"
            >
              Support
            </button>
            {isOwner && (
              <button
                onClick={() => navigate(AppView.ADMIN_PANEL)}
                className="w-full py-4 bg-orange-600/10 border border-orange-500/30 rounded-2xl text-sm font-black uppercase tracking-widest text-orange-500 hover:bg-orange-600/20 transition-all flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                Admin HQ
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
