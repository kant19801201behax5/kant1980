
import React, { useState } from 'react';
import { AppView, UserProfile, Subscription } from '../types';

interface ProfileProps {
  user: UserProfile;
  setView: (view: AppView) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, setView }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(user.subscription.billingCycle);
  const [autoRenew, setAutoRenew] = useState(user.subscription.autoRenew);

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      {/* Profile Header */}
      <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
        <div className="space-y-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-orange-600 rounded-[2rem] flex items-center justify-center text-4xl font-black text-white shadow-2xl shadow-orange-600/20">
              {user.email[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">{user.company}</h1>
              <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">{user.email} // ID: {user.id}</p>
            </div>
          </div>
        </div>

        <div className="glass border border-white/10 p-8 rounded-[2.5rem] flex gap-12">
          <div className="text-center">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Finance Link</p>
            <div className={`px-4 py-2 border rounded-full text-[10px] font-black uppercase transition-all ${
              user.subscription.paymentStatus === 'verified' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
              user.subscription.paymentStatus === 'pending_verification' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500 animate-pulse' : 'bg-slate-800 border-white/5 text-slate-500'
            }`}>
              {user.subscription.paymentStatus === 'verified' ? 'PAYMENT_OK' : 
               user.subscription.paymentStatus === 'pending_verification' ? 'VERIFYING_BANK_DOCS' : 'IDLE'}
            </div>
          </div>
          <div className="text-center">
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Neural Quota</p>
             <p className="text-xl font-black text-white">{(user.creditsLimit - user.creditsUsed).toLocaleString()} <span className="text-[10px] text-orange-500 italic">Remaining</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Subscription Control */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass border border-orange-500/20 rounded-[3rem] p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl"></div>
            <h3 className="text-xl font-black text-white uppercase mb-8 flex items-center gap-3 italic">
              Billing Matrix
            </h3>

            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Current Active Tier</p>
                  {user.subscription.paymentStatus === 'pending_verification' && (
                    <span className="text-[8px] font-black text-orange-500 uppercase animate-pulse">Upgrade Pending</span>
                  )}
                </div>
                <p className="text-3xl font-black text-white uppercase italic">{user.subscription.tier}</p>
              </div>

              {user.subscription.paymentStatus === 'pending_verification' && (
                <div className="p-4 bg-orange-600/10 border border-orange-500/20 rounded-xl">
                   <p className="text-[9px] text-orange-400 font-bold uppercase leading-relaxed">
                     Our treasury node is currently verifying your SWIFT/SEPA transfer. Access will be provisioned within 2-4 hours.
                   </p>
                </div>
              )}

              <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-white/5">
                <span className="text-[10px] font-black text-slate-400 uppercase">Billing Cycle</span>
                <div className="flex bg-white/5 p-1 rounded-xl">
                  <button 
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase transition-all ${billingCycle === 'monthly' ? 'bg-orange-600 text-white' : 'text-slate-500'}`}
                  >Monthly</button>
                  <button 
                    onClick={() => setBillingCycle('yearly')}
                    className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase transition-all ${billingCycle === 'yearly' ? 'bg-orange-600 text-white' : 'text-slate-500'}`}
                  >Yearly</button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4">
                <span className="text-[10px] font-black text-slate-400 uppercase">Auto-Renewal</span>
                <button 
                  onClick={() => setAutoRenew(!autoRenew)}
                  className={`w-12 h-6 rounded-full relative transition-all ${autoRenew ? 'bg-green-600' : 'bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${autoRenew ? 'translate-x-7' : 'translate-x-1'}`}></div>
                </button>
              </div>

              <button 
                onClick={() => setView(AppView.PRICING)}
                className="w-full py-5 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-xl active:scale-95"
              >
                Modify Subscription
              </button>
            </div>
          </div>

          <div className="glass border border-white/5 rounded-[3rem] p-10">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6 italic">Secure Payment Node</h3>
            <div className="space-y-4">
               <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-blue-500/30 cursor-pointer transition-all">
                  <div className="w-10 h-6 bg-slate-800 rounded border border-white/10 flex items-center justify-center">
                    <span className="text-[8px] font-black italic">BANK</span>
                  </div>
                  <span className="text-xs font-mono text-slate-300">WIRE TRANSFER ACTIVE</span>
               </div>
               <p className="text-[8px] text-slate-600 uppercase font-black tracking-widest text-center">Formal Invoicing Policy Active</p>
            </div>
          </div>
        </div>

        {/* Right: History & Operations */}
        <div className="lg:col-span-8 space-y-8">
           <div className="glass border border-white/10 rounded-[3rem] p-10 min-h-[600px]">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Operation History</h3>
                <div className="flex gap-2">
                   <button className="px-4 py-2 bg-white/5 rounded-lg text-[10px] font-black text-slate-500 uppercase hover:text-white transition-all">Export Archive</button>
                </div>
              </div>

              <div className="space-y-4">
                {user.history.length === 0 ? (
                  <div className="text-center py-32 opacity-20 uppercase font-black text-slate-600 tracking-widest">No operations recorded</div>
                ) : (
                  user.history.map((op) => (
                    <div key={op.id} className="group p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/5 transition-all flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="flex items-center gap-6">
                         <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black ${
                           op.metadata.mode === 'invoice' ? 'bg-orange-600/10 text-orange-500' : 'bg-blue-600/10 text-blue-400'
                         }`}>
                           {op.metadata.mode[0].toUpperCase()}
                         </div>
                         <div>
                            <p className="font-black text-white uppercase tracking-tight">{op.client}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{op.date} // {op.doc_type}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-8">
                         <div className="text-right">
                            <p className="text-xl font-black text-white italic">${op.total_sum.toLocaleString()}</p>
                            <p className="text-[9px] text-green-500 font-black uppercase">Verified</p>
                         </div>
                         <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                         </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
