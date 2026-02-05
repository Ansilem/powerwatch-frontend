import React from 'react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-white">
      <h1 className="text-4xl font-bold mb-8 text-amber-500">About PowerWatchZW</h1>
      
      <div className="space-y-6 text-slate-300 leading-relaxed">
        <p>
          PowerWatchZW was developed to address the information gap during periods of power instability in Zimbabwe. By leveraging historical grid data from 2020 to 2025, the system identifies patterns between maintenance, weather, and shortfall.
        </p>
        
        <h2 className="text-2xl font-bold text-white mt-10">How it Works</h2>
        <p>
          Our backend uses a Random Forest Machine Learning model. It processes variables such as monthly average temperature, rainfall, and planned maintenance outages to classify the likely Load Shedding Stage (0-4).
        </p>

        <h2 className="text-2xl font-bold text-white mt-10">Tech Stack</h2>
        <ul className="list-disc list-inside space-y-2">
          <li><span className="text-amber-500">Frontend:</span> React, Tailwind CSS, Chart.js</li>
          <li><span className="text-amber-500">Backend:</span> FastAPI (Python)</li>
          <li><span className="text-amber-500">Intelligence:</span> Scikit-Learn (Random Forest)</li>
        </ul>
      </div>
    </div>
  );
}