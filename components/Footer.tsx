
import React from 'react';
import { LogoIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-24">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <LogoIcon />
              <span className="font-serif text-xl tracking-widest font-bold">MARMO & ORO</span>
            </div>
            <p className="text-sm font-light leading-relaxed text-gray-500 max-w-xs mb-8">
              Pioneers of artisanal mineral surfaces since 1992. Every bucket of our paint is a piece of Italian heritage, crafted for the modern visionary.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#C5A059] transition-colors"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
              <a href="#" className="hover:text-[#C5A059] transition-colors"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg></a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-8">Collections</h4>
            <ul className="space-y-4 text-sm font-light text-gray-400">
              <li><a href="#" className="hover:text-black transition-colors">Mineral Plasters</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Metallic Glazes</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Stone Aggregates</a></li>
              <li><a href="#" className="hover:text-black transition-colors">The Marble Series</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-8">Support</h4>
            <ul className="space-y-4 text-sm font-light text-gray-400">
              <li><a href="#" className="hover:text-black transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Safety Data Sheets</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Application Guide</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Find an Applicator</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-8">The Insider Journal</h4>
            <p className="text-sm font-light text-gray-500 mb-6">Receive exclusive design insights and collection previews.</p>
            <form className="flex border-b border-gray-300 pb-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-none outline-none text-[10px] tracking-widest flex-grow placeholder:text-gray-300"
              />
              <button className="text-[10px] tracking-widest uppercase hover:text-[#C5A059] transition-colors">Subscribe</button>
            </form>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-100 gap-6">
          <p className="text-[10px] tracking-widest text-gray-400 uppercase">© 2024 MARMO & ORO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10 text-[10px] tracking-widest text-gray-400 uppercase">
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors">Sustainability</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
