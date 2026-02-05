import React from 'react';
import { Zap, Github, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-12 pb-8 px-6 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="md:col-span-2">
          <Link to="/" className="text-2xl font-black flex items-center gap-2 mb-4">
            <Zap className="text-amber-500 fill-amber-500" /> 
            POWERWATCH<span className="text-amber-500">ZW</span>
          </Link>
          <p className="text-slate-400 max-w-sm leading-relaxed">
            Empowering Zimbabweans with AI-driven energy insights. 
            Plan your day, protect your appliances, and stay informed about the national grid.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Navigation</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link to="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
            <li><Link to="/dashboard" className="hover:text-amber-500 transition-colors">Dashboard</Link></li>
            <li><Link to="/about" className="hover:text-amber-500 transition-colors">About Project</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Contact</h4>
          <div className="flex gap-4 text-slate-400">
            <a href="#" className="hover:text-amber-500 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Github size={20} /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Mail size={20} /></a>
          </div>
          <p className="text-slate-500 text-xs mt-4 italic">
            Data sourced from historical ZESA & Meteorological records.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        <p>© {currentYear} PowerWatchZW. All rights reserved.</p>
      </div>
    </footer>
  );
}