
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Works from './pages/Works';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Resume from './pages/Resume';
import Certificates from './pages/Certificates';
import CertificateDetail from './pages/CertificateDetail';

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#121212] selection:bg-[#CCFF00] selection:text-black">
        <CustomCursor />
        <Navbar />
        
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/works" element={<Works />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/certificate/:id" element={<CertificateDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Floating Decorative Elements */}
        <div className="fixed -bottom-10 -right-10 w-40 h-40 bg-[#FF007F] opacity-10 rounded-full blur-[100px] pointer-events-none" />
        <div className="fixed -top-10 -left-10 w-40 h-40 bg-[#00FFFF] opacity-10 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </Router>
  );
};

export default App;
