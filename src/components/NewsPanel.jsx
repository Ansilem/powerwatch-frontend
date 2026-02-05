import React from 'react';
import { AlertTriangle, Clock } from 'lucide-react';

export default function NewsPanel({ news }) {
  return (
    <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 h-full shadow-inner">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
        <AlertTriangle size={18} className="text-amber-500" /> ZESA Updates
      </h3>
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {news && news.length > 0 ? news.map(item => (
          <div key={item.id} className="group border-b border-slate-700/50 pb-4 last:border-0">
            <div className="flex justify-between items-start mb-1">
               <h4 className="font-semibold text-amber-500 group-hover:text-amber-400 transition-colors text-sm">
                {item.title}
              </h4>
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <Clock size={10} /> Just Now
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{item.content}</p>
          </div>
        )) : (
          <p className="text-slate-500 text-sm italic">No active alerts from ZESA at this moment.</p>
        )}
      </div>
    </div>
  );
}