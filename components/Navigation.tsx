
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
        <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold text-white group-hover:scale-110 transition-transform">
          P
        </div>
        <span className="text-xl font-bold tracking-tight text-white">PHOENIX <span className="text-orange-500">AI</span></span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <button 
          onClick={() => setView(AppView.LANDING)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.LANDING ? 'text-orange-500' : ''}`}
        >
          Product
        </button>
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.DASHBOARD ? 'text-orange-500' : ''}`}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setView(AppView.API_DOCS)}
          className={`hover:text-orange-500 transition-colors ${currentView === AppView.API_DOCS ? 'text-orange-500' : ''}`}
        >
          API
        </button>
      </div>

      <button 
        onClick={() => setView(AppView.DASHBOARD)}
        className="bg-orange-600 hover:bg-orange-500 px-5 py-2 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
      >
        Try Free
      </button>
    </nav>
  );
};
