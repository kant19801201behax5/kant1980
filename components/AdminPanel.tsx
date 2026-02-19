
import React, { useState } from 'react';
import { SystemHealth, UserProfile } from '../types';

interface AdminPanelProps {
  users: UserProfile[];
  updateUser: (email: string, updates: Partial<UserProfile>) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ users, updateUser }) => {
  const [health] = useState<SystemHealth>({
    cpuUsage: 42,
    ramUsage: 68,
    apiLatency: 120,
    activeUsers: 14,
    totalRevenue: 12450,
    blacklistedIPs: ['192.168.1.1', '45.12.33.1']
  });

  const confirmPayment = (u: UserProfile) => {
    // Use the tier the client actually requested, fall back to next tier
    const targetTier = u.subscription.requestedTier
      || (u.subscription.tier === 'Free' ? 'Pro' : 'Enterprise');
    const limits: Record<string, number> = { Free: 5, Pro: 1000, Enterprise: 99999 };

    updateUser(u.email, {
      subscription: {
        ...u.subscription,
        tier: targetTier,
        paymentStatus: 'verified',
        status: 'active',
        requestedTier: undefined,
        invoiceNumber: undefined
      },
      creditsLimit: limits[targetTier]
    });
  };

  const handleTierChange = (email: string, tier: 'Free' | 'Pro' | 'Enterprise') => {
    const limits = { 'Free': 5, 'Pro': 1000, 'Enterprise': 99999 };
    updateUser(email, { 
      subscription: { ...users.find(u => u.email === email)!.subscription, tier, paymentStatus: 'verified' },
      creditsLimit: limits[tier]
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase">Command <span className="text-orange-500">HQ</span></h1>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em] mt-2">Financial Node Control & Monitoring</p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
            <p className="text-[10px] font-black text-green-500 uppercase">System Status</p>
            <p className="text-xl font-black text-white">NOMINAL</p>
          </div>
        </div>
      </div>

      {/* Financial Alerts Area */}
      {users.some(u => u.subscription.paymentStatus === 'pending_verification') && (
        <div className="p-6 bg-orange-600/10 border border-orange-500/30 rounded-[2rem] flex items-center justify-between animate-pulse">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-black">!</div>
              <div>
                <p className="text-xs font-black text-orange-500 uppercase tracking-widest">Incoming Payment Signals</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Action required: Verify bank receipts for pending nodes.</p>
              </div>
           </div>
        </div>
      )}

      {/* User Management */}
      <div className="glass border border-white/10 rounded-[3rem] p-10">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl font-black text-white uppercase italic">User Database & Quotas</h3>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full">
            Total Users: {users.length}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10px] text-slate-500 uppercase font-black tracking-widest">
                <th className="pb-6">Company / Node</th>
                <th className="pb-6">Current Tier</th>
                <th className="pb-6">Fin. Status</th>
                <th className="pb-6">Usage</th>
                <th className="pb-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {users.map(u => (
                <tr key={u.email} className={`border-b border-white/5 transition-all ${u.subscription.paymentStatus === 'pending_verification' ? 'bg-orange-600/5' : 'hover:bg-white/[0.02]'}`}>
                  <td className="py-6">
                    <p className="text-white font-black">{u.company}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{u.email}</p>
                  </td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                      u.subscription.tier === 'Enterprise' ? 'bg-orange-600/20 text-orange-500' :
                      u.subscription.tier === 'Pro' ? 'bg-blue-600/20 text-blue-400' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {u.subscription.tier}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${
                         u.subscription.paymentStatus === 'verified' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' :
                         u.subscription.paymentStatus === 'pending_verification' ? 'bg-orange-500 animate-pulse shadow-[0_0_8px_#f97316]' : 'bg-slate-700'
                       }`}></div>
                       <span className={`text-[10px] font-black uppercase tracking-widest ${
                         u.subscription.paymentStatus === 'verified' ? 'text-green-500' :
                         u.subscription.paymentStatus === 'pending_verification' ? 'text-orange-500' : 'text-slate-500'
                       }`}>
                         {u.subscription.paymentStatus}
                       </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[9px] font-black uppercase mb-1">
                        <span className="text-white">{u.creditsUsed} / {u.creditsLimit}</span>
                      </div>
                      <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${u.creditsUsed > u.creditsLimit * 0.9 ? 'bg-red-500' : 'bg-orange-500'}`}
                          style={{ width: `${(u.creditsUsed / u.creditsLimit) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 text-right space-x-2">
                    {u.subscription.paymentStatus === 'pending_verification' ? (
                       <button 
                        onClick={() => confirmPayment(u)}
                        className="px-6 py-2 bg-orange-600 text-white rounded-lg text-[9px] font-black uppercase hover:bg-orange-500 transition-all shadow-lg shadow-orange-600/20"
                      >
                        Confirm Receipt
                      </button>
                    ) : (
                      <>
                        <button 
                          onClick={() => handleTierChange(u.email, 'Pro')}
                          className="px-3 py-1 bg-blue-600/10 text-blue-400 border border-blue-600/20 rounded-lg text-[9px] font-black uppercase hover:bg-blue-600 hover:text-white transition-all"
                        >
                          Pro
                        </button>
                        <button 
                          onClick={() => handleTierChange(u.email, 'Enterprise')}
                          className="px-3 py-1 bg-orange-600/10 text-orange-500 border border-orange-600/20 rounded-lg text-[9px] font-black uppercase hover:bg-orange-600 hover:text-white transition-all"
                        >
                          Ent
                        </button>
                        <button 
                          onClick={() => updateUser(u.email, { creditsUsed: 0 })}
                          className="px-3 py-1 bg-white/5 text-slate-400 border border-white/10 rounded-lg text-[9px] font-black uppercase hover:text-white transition-all"
                        >
                          Reset
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
