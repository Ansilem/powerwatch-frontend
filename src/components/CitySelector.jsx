import React from 'react';
import { MapPin } from 'lucide-react';

export default function CitySelector({ selectedCity, onCityChange }) {
  const cities = ["Harare", "Bulawayo", "Mutare", "Gweru", "Masvingo"];

  return (
    <div className="flex items-center gap-3 bg-slate-800 p-2 px-4 rounded-xl border border-slate-700 shadow-sm">
      <MapPin className="text-amber-500" size={18} />
      <select 
        className="bg-transparent border-none focus:ring-0 text-white font-semibold cursor-pointer outline-none text-sm"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
      >
        {cities.map(city => (
          <option key={city} value={city} className="bg-slate-800 text-white">
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}