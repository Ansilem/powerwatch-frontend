import React from 'react';
import { Clock } from 'lucide-react';

export default function OutageWindow({ stage }) {
  // Logic: Map stages to typical ZESA windows for Zimbabwe
  const getWindow = (s) => {
    if (s === 0) return "No outages expected";
    if (s === 1) return "05:00 - 09:00";
    if (s === 2) return "05:00 - 11:00";
    return "05:00 - 22:00 (Critical)";
  };

  return (
    <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700 flex items-center gap-4">
      <div className="bg-amber-500/10 p-3 rounded-xl">
        <Clock className="text-amber-500" size={24} />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Likely Outage Window</p>
        <p className="text-lg font-bold text-white">{getWindow(stage)}</p>
      </div>
    </div>
  );
}