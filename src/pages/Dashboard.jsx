import React, { useState, useEffect } from 'react';
import { fetchPrediction, fetchNews } from '../api/api';

// Individual Components
import StageCard from '../components/StageCard';
import CitySelector from '../components/CitySelector';
import NewsPanel from '../components/NewsPanel';
import OutageWindow from '../components/OutageWindow';
import RiskChart from '../components/RiskChart';

// Icons
import { Zap, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const [city, setCity] = useState('Harare');
  const [data, setData] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data whenever the city changes
  useEffect(() => {
    loadDashboardData();
  }, [city]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const predRes = await fetchPrediction(city);
      const newsRes = await fetchNews();
      setData(predRes.data);
      setNews(newsRes.data);
    } catch (err) {
      console.error("Backend Connection Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      {/* Dashboard Header */}
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-2 tracking-tight">
            <Zap className="text-amber-500 fill-amber-500" /> 
            LIVE<span className="text-amber-500">DASHBOARD</span>
          </h1>
          <p className="text-slate-400 text-sm">Real-time load shedding analysis for Zimbabwe</p>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={loadDashboardData} 
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400"
            title="Refresh Data"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
          </button>
          <CitySelector selectedCity={city} onCityChange={setCity} />
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Status & News */}
        <div className="flex flex-col gap-6 h-full">
          <StageCard stage={data?.predicted_stage} />
          
          <OutageWindow stage={data?.predicted_stage} />
          
          <div className="flex-grow min-h-[350px]">
            <NewsPanel news={news} />
          </div>
        </div>

        {/* Right Column: Analytics & Forecast */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl h-full">
            <div className="flex flex-col mb-8">
              <h3 className="text-xl font-bold text-white">24-Hour Risk Forecast</h3>
              <p className="text-slate-400 text-sm italic mt-1">
                Predicted probability of power outages based on current grid demand.
              </p>
            </div>
            
            <div className="h-[400px] w-full">
              <RiskChart stage={data?.predicted_stage} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Note */}
      <footer className="max-w-6xl mx-auto mt-12 text-center">
        <p className="text-slate-600 text-[10px] uppercase tracking-widest font-bold">
          Model v1.0 • Random Forest Classifier • Training Data: 2020-2025
        </p>
      </footer>
    </div>
  );
}