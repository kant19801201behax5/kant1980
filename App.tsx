
import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { ApiDocs } from './components/ApiDocs';
import { MarketingStudio } from './components/MarketingStudio';
import { Pricing } from './components/Pricing';
import { SupportModal } from './components/SupportModal';
import { Profile } from './components/Profile';
import { AdminPanel } from './components/AdminPanel';
import { AppView, UserProfile, ProcessingMode } from './types';

const MOCK_USER: UserProfile = {
  id: "PHX-772-NODE",
  email: "engineering@globex.corp",
  company: "Globex Industrial Corp",
  subscription: {
    tier: 'Pro',
    status: 'active',
    billingCycle: 'monthly',
    nextPaymentDate: "2024-12-15",
    autoRenew: true
  },
  usage: { used: 45, limit: 1000 },
  history: [
    { 
      id: "op_1", 
      client: "Tesla Giga Berlin", 
      total_sum: 45200.50, 
      date: "2024-11-01", 
      doc_type: "INVOICE", 
      items: [], 
      verification_notes: "OK", 
      metadata: { processingTimeMs: 1200, mode: ProcessingMode.INVOICE } 
    },
    { 
      id: "op_2", 
      client: "SpaceX Starbase", 
      total_sum: 128900.00, 
      date: "2024-10-28", 
      doc_type: "BLUEPRINT", 
      items: [], 
      verification_notes: "OK", 
      metadata: { processingTimeMs: 4500, mode: ProcessingMode.BLUEPRINT } 
    }
  ]
};

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.LANDING);
  const [isSupportOpen, setSupportOpen] = useState(false);
  const [activeError, setActiveError] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);

  const openErrorReport = (err: string) => {
    setActiveError(err);
    setSupportOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-orange-500/40 flex flex-col">
      <Navigation currentView={currentView} setView={setView} openSupport={() => { setActiveError(null); setSupportOpen(true); }} />
      
      <main className="flex-grow animate-in fade-in duration-700">
        {currentView === AppView.LANDING && <Landing setView={setView} />}
        {currentView === AppView.DASHBOARD && <Dashboard setView={setView} onReportError={openErrorReport} tier={user.subscription.tier} />}
        {currentView === AppView.PROFILE && <Profile user={user} setView={setView} />}
        {currentView === AppView.API_DOCS && <ApiDocs />}
        {currentView === AppView.MARKETING_STUDIO && <MarketingStudio setView={setView} />}
        {currentView === AppView.PRICING && <Pricing setView={setView} />}
        {currentView === AppView.ADMIN_PANEL && <AdminPanel />}
      </main>

      <SupportModal isOpen={isSupportOpen} onClose={() => setSupportOpen(false)} initialError={activeError} />

      <footer className="py-12 px-6 border-t border-white/5 glass z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">&copy; 2024 PHOENIX INDUSTRIAL SYSTEMS</span>
           </div>
           <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-500">
              <button onClick={() => setView(AppView.ADMIN_PANEL)} className="hover:text-white transition-colors">Admin HQ</button>
              <button onClick={() => setView(AppView.PROFILE)} className="hover:text-white transition-colors">Command Center</button>
              <button onClick={() => setSupportOpen(true)} className="hover:text-white transition-colors">Support Desk</button>
              <span className="text-slate-600">UKRAINE_NODE_ACTIVE</span>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
