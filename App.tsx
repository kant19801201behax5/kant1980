
import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { ApiDocs } from './components/ApiDocs';
import { MarketingStudio } from './components/MarketingStudio';
import { Pricing } from './components/Pricing';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.LANDING);

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-orange-500/40 flex flex-col">
      <Navigation currentView={currentView} setView={setView} />
      
      <main className="flex-grow animate-in fade-in duration-700">
        {currentView === AppView.LANDING && <Landing setView={setView} />}
        {currentView === AppView.DASHBOARD && <Dashboard setView={setView} />}
        {currentView === AppView.API_DOCS && <ApiDocs />}
        {currentView === AppView.MARKETING_STUDIO && <MarketingStudio setView={setView} />}
        {currentView === AppView.PRICING && <Pricing setView={setView} />}
      </main>

      {/* Global Footer for Trust */}
      <footer className="py-12 px-6 border-t border-white/5 glass z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">&copy; 2024 PHOENIX INDUSTRIAL SYSTEMS</span>
           </div>
           <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-500">
              <button onClick={() => setView(AppView.API_DOCS)} className="hover:text-white transition-colors cursor-pointer">Privacy</button>
              <button onClick={() => setView(AppView.API_DOCS)} className="hover:text-white transition-colors cursor-pointer">Terms</button>
              <button onClick={() => setView(AppView.API_DOCS)} className="hover:text-white transition-colors cursor-pointer">Security</button>
              <span className="text-slate-800">|</span>
              <span className="text-slate-600">UKRAINE_NODE_ACTIVE</span>
           </div>
        </div>
      </footer>

      {/* Persistence Floating Help / CTA for mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <button 
          onClick={() => setView(AppView.DASHBOARD)}
          className="bg-orange-600 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl shadow-orange-600/50 hover:scale-110 active:scale-90 transition-all border-4 border-slate-950"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
