
import React, { useState, Suspense, lazy } from 'react';
import { Navigation } from './components/Navigation';
import { Landing } from './components/Landing';
import { SupportModal } from './components/SupportModal';
import { FeaturesModal } from './components/FeaturesModal';
import { AppView, UserProfile, ProcessingMode, ExtractionResult } from './types';

// Lazy-loaded views — each is downloaded only when the user first visits that page.
// This splits the JS bundle and cuts initial load time significantly.
const Dashboard      = lazy(() => import('./components/Dashboard').then(m => ({ default: m.Dashboard })));
const ApiDocs        = lazy(() => import('./components/ApiDocs').then(m => ({ default: m.ApiDocs })));
const MarketingStudio = lazy(() => import('./components/MarketingStudio').then(m => ({ default: m.MarketingStudio })));
const Pricing        = lazy(() => import('./components/Pricing').then(m => ({ default: m.Pricing })));
const Profile        = lazy(() => import('./components/Profile').then(m => ({ default: m.Profile })));
const AdminPanel     = lazy(() => import('./components/AdminPanel').then(m => ({ default: m.AdminPanel })));

const INITIAL_USERS: UserProfile[] = [
  {
    id: "PHX-772-NODE",
    email: "engineering@globex.corp",
    company: "Globex Industrial Corp",
    subscription: {
      tier: 'Pro',
      status: 'active',
      paymentStatus: 'verified',
      billingCycle: 'monthly',
      nextPaymentDate: "2026-12-15",
      autoRenew: true
    },
    creditsUsed: 45,
    creditsLimit: 1000,
    history: [
      {
        id: "op_1",
        client: "Tesla Giga Berlin",
        total_sum: 45200.50,
        date: "2026-02-01",
        doc_type: "INVOICE",
        items: [],
        verification_notes: "OK",
        metadata: { processingTimeMs: 1200, mode: ProcessingMode.INVOICE }
      }
    ]
  },
  {
    id: "PHX-101-FREE",
    email: "guest@startup.io",
    company: "Agile Logistics Ltd",
    subscription: {
      tier: 'Free',
      status: 'active',
      paymentStatus: 'idle',
      billingCycle: 'monthly',
      nextPaymentDate: "2026-12-30",
      autoRenew: false
    },
    creditsUsed: 5,
    creditsLimit: 5,
    history: []
  }
];

// ─── OWNER CONFIGURATION ─────────────────────────────────────────────────────
// This email determines who has admin/owner access (Admin HQ, Studio).
// ⚠️  UPDATE THIS to your real login email before going live.
// When real authentication is added, replace this constant with a role check.
const OWNER_EMAIL = "engineering@globex.corp"; // ← CHANGE THIS

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.LANDING);
  const [isSupportOpen, setSupportOpen] = useState(false);
  const [isGuideOpen, setGuideOpen] = useState(false);
  const [activeError, setActiveError] = useState<string | null>(null);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [currentUserEmail] = useState<string>(OWNER_EMAIL);

  const currentUser = users.find(u => u.email === currentUserEmail) || users[0];
  const isOwner = currentUser.email === OWNER_EMAIL;

  const updateUser = (email: string, updates: Partial<UserProfile>) => {
    setUsers(prev => prev.map(u => u.email === email ? { ...u, ...updates } : u));
  };

  const handleExtractionComplete = (result: ExtractionResult) => {
    updateUser(currentUserEmail, {
      creditsUsed: currentUser.creditsUsed + 1,
      history: [result, ...currentUser.history]
    });
  };

  const openErrorReport = (err: string) => {
    setActiveError(err);
    setSupportOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-orange-500/40 flex flex-col">
      <Navigation
        currentView={currentView}
        setView={setView}
        openSupport={() => { setActiveError(null); setSupportOpen(true); }}
        openGuide={() => setGuideOpen(true)}
        isOwner={isOwner}
        credits={{ used: currentUser.creditsUsed, limit: currentUser.creditsLimit }}
      />

      <main className="flex-grow animate-in fade-in duration-700">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-10 h-10 border-t-2 border-orange-500 rounded-full animate-spin"></div>
          </div>
        }>
          {currentView === AppView.LANDING && <Landing setView={setView} openGuide={() => setGuideOpen(true)} />}
          {currentView === AppView.DASHBOARD && (
            <Dashboard
              user={currentUser}
              setView={setView}
              onReportError={openErrorReport}
              onExtractionComplete={handleExtractionComplete}
            />
          )}
          {currentView === AppView.PROFILE        && <Profile user={currentUser} setView={setView} />}
          {currentView === AppView.API_DOCS        && <ApiDocs />}
          {currentView === AppView.MARKETING_STUDIO && <MarketingStudio setView={setView} />}
          {currentView === AppView.PRICING          && <Pricing user={currentUser} updateUser={updateUser} setView={setView} />}
          {currentView === AppView.ADMIN_PANEL      && <AdminPanel users={users} updateUser={updateUser} />}
        </Suspense>
      </main>

      <SupportModal isOpen={isSupportOpen} onClose={() => setSupportOpen(false)} initialError={activeError} />
      <FeaturesModal isOpen={isGuideOpen} onClose={() => setGuideOpen(false)} />

      <footer className="py-12 px-6 border-t border-white/5 glass z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">&copy; 2026 PHOENIX INDUSTRIAL SYSTEMS</span>
           </div>
           <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-500">
              <button onClick={() => setView(AppView.PROFILE)} className="hover:text-white transition-colors">My Account</button>
              <button onClick={() => setView(AppView.PRICING)} className="hover:text-white transition-colors">Pricing</button>
              <button onClick={() => setSupportOpen(true)} className="hover:text-white transition-colors">Support Desk</button>
              {isOwner && (
                <button onClick={() => setView(AppView.ADMIN_PANEL)} className="hover:text-orange-500 transition-colors text-orange-700">Admin HQ</button>
              )}
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
