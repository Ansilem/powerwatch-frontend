import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';

// Page Components
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import About from './pages/About';

function App() {
  return (
    <Router>
      {/* The 'flex flex-col min-h-screen' classes ensure the footer 
        stays at the bottom of the screen on every page.
      */}
      <div className="flex flex-col min-h-screen bg-slate-900 text-white">
        
        {/* Navigation bar stays at the top */}
        <Navbar />

        {/* The 'flex-grow' div pushes the footer down 
          if the page content is small.
        */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Footer stays at the bottom */}
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;