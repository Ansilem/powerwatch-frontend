import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function RiskChart({ stage = 0 }) {
  // We generate a curve that "peaks" based on the current Stage
  // Higher stage = Higher risk peaks during morning and evening
  const baseRisk = stage * 0.8; 
  const hourlyData = [
    0.2, 0.2, 0.1, 0.5, 1.2, 2.8, 3.5, 3.0, 1.5, 0.8, 0.5, 0.4, 
    0.4, 0.6, 1.0, 1.5, 2.5, 3.8, 4.0, 3.5, 2.0, 1.0, 0.5, 0.3
  ].map(val => Math.min(4, val + baseRisk)); // Offset the risk by the current Stage

  const data = {
    labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    datasets: [{
      label: 'Outage Risk Level',
      data: hourlyData,
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 6,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#f59e0b',
        bodyColor: '#fff',
        borderColor: '#334155',
        borderWidth: 1
      }
    },
    scales: {
      y: { 
        min: 0, 
        max: 5, 
        grid: { color: '#334155' }, 
        ticks: { color: '#94a3b8', callback: (value) => value === 4 ? 'High' : value === 0 ? 'Low' : value } 
      },
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
    }
  };

  return <Line data={data} options={options} />;
}