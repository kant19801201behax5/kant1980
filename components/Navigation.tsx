
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer group" 
        onClick={() => setView(AppView.LANDING)}
      >
        <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform shadow-lg shadow-orange-600/20">
          P
        </div>
        <span className="text-xl font-bold tracking-tight text-white uppercase italic">PHOENIX <span className="text-orange-500">SYSTEM</span></span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
        <button 
          onClick={() => setView(AppView.LANDING)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.LANDING ? 'text-orange-500' : ''}`}
        >
          Intelligence
        </button>
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.DASHBOARD ? 'text-orange-500' : ''}`}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setView(AppView.PRICING)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.PRICING ? 'text-orange-500' : ''}`}
        >
          Pricing
        </button>
        <button 
          onClick={() => setView(AppView.MARKETING_STUDIO)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.MARKETING_STUDIO ? 'text-orange-500' : ''}`}
        >
          Studio
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex flex-col items-end mr-4">
           <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">System Status</span>
           <span className="text-[10px] font-bold text-white">NORTH_AMERICA_NODE_01</span>
        </div>
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className="bg-orange-600 hover:bg-orange-500 px-6 py-2.5 rounded-full text-xs font-black text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-orange-600/20 flex items-center gap-2"
        >
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
          Console
        </button>
      </div>
    </nav>
  );
};
