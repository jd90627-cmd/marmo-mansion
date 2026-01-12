
import React, { useState, useEffect } from 'react';
import { LogoIcon } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItemClass = "hover:text-[#C5A059] transition-colors duration-500 tracking-[0.4em]";

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 py-6 px-10 flex items-center justify-between ${
        isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4' : 'bg-transparent py-8'
      }`}
    >
      <nav className="hidden lg:flex items-center gap-12 text-[9px] uppercase font-semibold">
        <a href="#heritage" className={navItemClass}>Heritage</a>
        <a href="#collections" className={navItemClass}>Collections</a>
        <a href="#inspiration" className={navItemClass}>Inspiration</a>
      </nav>

      <div className="flex flex-col items-center gap-1 absolute left-1/2 -translate-x-1/2">
        <LogoIcon />
        <span className="font-serif text-xl tracking-[0.2em] font-bold leading-tight">MARMO & ORO</span>
      </div>

      <div className="flex items-center gap-8">
        <nav className="hidden lg:flex items-center gap-12 text-[9px] uppercase font-semibold mr-8">
          <a href="#academy" className={navItemClass}>Academy</a>
          <a href="#concierge" className={navItemClass}>Concierge</a>
        </nav>
        
        <div className="flex items-center gap-6">
          <svg className="w-4 h-4 cursor-pointer hover:text-[#C5A059] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <div className="relative cursor-pointer group">
            <svg className="w-4 h-4 group-hover:text-[#C5A059] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            <span className="absolute -top-2 -right-2 bg-[#C5A059] text-white text-[7px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">0</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
