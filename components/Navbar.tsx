
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'หน้าแรก' },
    { path: '/works', label: 'ผลงาน' },
    { path: '/resume', label: 'ประวัติ' },
    { path: '/certificates', label: 'รางวัล' },
    { path: '/about', label: 'ติดต่อ' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'py-4 bg-[#121212]/80 backdrop-blur-xl border-b-2 border-[#00FFFF]/30' : 'py-8 bg-transparent'
    }`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter hover-trigger group flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FF007F] brutal-border rotate-45 group-hover:rotate-90 transition-transform duration-500" />
          <span className="group-hover:text-[#FF007F] transition-colors uppercase">The Gallery</span>
        </Link>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs md:text-sm font-black tracking-wider transition-all hover-trigger relative py-2 ${
                location.pathname === link.path ? 'text-[#CCFF00]' : 'text-white hover:text-[#00FFFF]'
              }`}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#CCFF00] shadow-[0_0_10px_#CCFF00]" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
