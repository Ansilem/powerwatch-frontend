import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-black flex items-center gap-2">
          <Zap className="text-amber-500" /> PowerWatch<span className="text-amber-500">ZW</span>
        </Link>
        <div className="space-x-8 font-medium text-sm uppercase tracking-widest">
          <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <Link to="/dashboard" className="hover:text-amber-500 transition-colors">Dashboard</Link>
          <Link to="/about" className="hover:text-amber-500 transition-colors">About</Link>
        </div>
      </div>
    </nav>
  );
}