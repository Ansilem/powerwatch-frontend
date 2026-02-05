import React from 'react';

export default function StageCard({ stage }) {
  const isShedding = stage > 0;

  return (
    <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden h-full">
      <div className={`absolute -top-10 -right-10 w-32 h-32 blur-3xl rounded-full ${isShedding ? 'bg-red-500/10' : 'bg-green-500/10'}`}></div>
      
      <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">Live Prediction</h2>
      <div className="flex items-baseline gap-2">
        <span className="text-7xl font-black text-white">Stage {stage ?? '0'}</span>
      </div>
      
      <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold mt-6 tracking-wide ${isShedding ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'}`}>
        {isShedding ? 'ACTIVE LOAD SHEDDING' : 'POWER STABLE'}
      </div>
    </div>
  );
}