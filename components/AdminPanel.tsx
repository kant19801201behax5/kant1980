
import React, { useState } from 'react';
import { SystemHealth, AppView } from '../types';

export const AdminPanel: React.FC = () => {
  const [health] = useState<SystemHealth>({
    cpuUsage: 42,
    ramUsage: 68,
    apiLatency: 120,
    activeUsers: 14,
    totalRevenue: 12450,
    blacklistedIPs: ['192.168.1.1', '45.12.33.1']
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase">Command <span className="text-orange-500">HQ</span></h1>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em] mt-2">Phoenix System Core Monitoring</p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-green-500/10 border border-green-500/20 rounded-2xl">
            <p className="text-[10px] font-black text-green-500 uppercase">System Status</p>
            <p className="text-xl font-black text-white">NOMINAL</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `$${health.totalRevenue.toLocaleString()}`, color: 'text-orange-500' },
          { label: 'Active Sessions', value: health.activeUsers, color: 'text-blue-400' },
          { label: 'API Latency', value: `${health.apiLatency}ms`, color: 'text-purple-400' },
          { label: 'Server Load', value: `${health.cpuUsage}%`, color: 'text-yellow-500' }
        ].map((stat, i) => (
          <div key={i} className="glass border border-white/5 p-8 rounded-[2rem]">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{stat.label}</p>
            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* User Management */}
        <div className="lg:col-span-8 glass border border-white/10 rounded-[3rem] p-10">
          <h3 className="text-xl font-black text-white uppercase mb-8 italic">User Database</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-slate-500 uppercase font-black tracking-widest">
                  <th className="pb-4">Company</th>
                  <th className="pb-4">Tier</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4">Action</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium">
                <tr className="border-b border-white/5">
                  <td className="py-6 text-white font-bold">Tesla Giga Berlin</td>
                  <td><span className="px-3 py-1 bg-orange-600/10 text-orange-500 rounded-full text-[10px] font-black">ENTERPRISE</span></td>
                  <td><span className="text-green-500 font-black text-[10px] uppercase">Active</span></td>
                  <td><button className="text-red-500 font-black text-[10px] uppercase hover:underline">Ban Node</button></td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 text-white font-bold">SpaceX Starbase</td>
                  <td><span className="px-3 py-1 bg-blue-600/10 text-blue-500 rounded-full text-[10px] font-black">PRO</span></td>
                  <td><span className="text-yellow-500 font-black text-[10px] uppercase">Past Due</span></td>
                  <td><button className="text-red-500 font-black text-[10px] uppercase hover:underline">Ban Node</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Cloud Infrastructure Advisor */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass border border-orange-500/30 rounded-[3rem] p-10 bg-orange-600/5">
            <h3 className="text-sm font-black text-orange-500 uppercase tracking-widest mb-4">Cloud Scaling Alert</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium mb-6">
              Current Node: <span className="text-white font-black">E2-Free (Google Cloud)</span>. 
              Capacity will reach 90% threshold in <span className="text-white font-black">14 days</span> based on current growth.
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase">Recommended Upgrade</p>
                <p className="text-white font-black">e2-standard-4 (16GB RAM)</p>
                <p className="text-[10px] text-orange-500 font-bold mt-1">Est. Cost: $67.40/mo</p>
              </div>
            </div>
          </div>

          <div className="glass border border-white/5 rounded-[3rem] p-10">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6">Security Firewall</h3>
            <div className="space-y-3">
              {health.blacklistedIPs.map(ip => (
                <div key={ip} className="flex justify-between items-center p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                  <span className="text-xs font-mono text-red-400">{ip}</span>
                  <span className="text-[8px] font-black text-red-500 uppercase">Blocked</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
