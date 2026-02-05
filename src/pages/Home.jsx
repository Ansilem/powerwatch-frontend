import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, BarChart3, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-slate-900 text-white">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
          Stay Ahead of the <span className="text-amber-500">Darkness.</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10">
          PowerWatchZW uses Machine Learning to predict load shedding stages and outage windows across Zimbabwe, helping you plan your day with confidence.
        </p>
        <Link to="/dashboard" className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-amber-500/20">
          Open Dashboard
        </Link>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 py-20">
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
          <Zap className="text-amber-500 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Smart Predictions</h3>
          <p className="text-slate-400 text-sm">AI-driven forecasts based on historical shortfall and weather patterns.</p>
        </div>
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
          <Clock className="text-amber-500 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Real-time Windows</h3>
          <p className="text-slate-400 text-sm">Know exactly when outages are likely to occur in your specific city.</p>
        </div>
        <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
          <BarChart3 className="text-amber-500 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Detailed Insights</h3>
          <p className="text-slate-400 text-sm">Visualize risk levels with interactive 24-hour demand/supply charts.</p>
        </div>
      </section>
    </div>
  );
}