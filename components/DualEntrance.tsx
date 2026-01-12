
import React, { useState } from 'react';

const DualEntrance: React.FC = () => {
  const [hoveredSide, setHoveredSide] = useState<'architect' | 'artisan' | null>(null);

  return (
    <section className="flex flex-col md:flex-row h-screen w-full bg-onyx overflow-hidden relative">
      {/* Designers / Architects Section */}
      <div 
        onMouseEnter={() => setHoveredSide('architect')}
        onMouseLeave={() => setHoveredSide(null)}
        className={`relative flex-1 overflow-hidden transition-all duration-1000 ease-in-out cursor-pointer border-r border-white/5 
          ${hoveredSide === 'artisan' ? 'opacity-30 scale-[0.98]' : 'opacity-100 scale-100'}`}
      >
        <img 
          src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1600" 
          alt="Architectural Vision"
          className={`w-full h-full object-cover transition-all duration-[2000ms] 
            ${hoveredSide === 'architect' ? 'grayscale-0 scale-110' : 'grayscale brightness-50'}`}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 z-10">
          <span className="text-[10px] tracking-[0.8em] uppercase mb-6 font-display text-bronze">The Specification</span>
          <h2 className="text-4xl md:text-7xl font-display mb-8 tracking-[0.1em] text-center">
            FOR ARCHITECTS:<br/>
            <span className="italic font-serif text-white/80">Define the Space</span>
          </h2>
          <div className={`max-w-md transition-all duration-1000 ${hoveredSide === 'architect' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-center text-xs font-lato font-light leading-loose tracking-[0.2em] uppercase text-white/60 mb-10">
              Access technical portfolios, BIM objects, and high-resolution material shaders for prestigious developments.
            </p>
            <div className="flex justify-center">
              <button className="px-12 py-5 border border-bronze text-bronze text-[9px] tracking-[0.5em] uppercase hover:bg-bronze hover:text-white transition-all duration-500 font-bold">
                Enter Designer Studio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Craftsmen / Artisans Section */}
      <div 
        onMouseEnter={() => setHoveredSide('artisan')}
        onMouseLeave={() => setHoveredSide(null)}
        className={`relative flex-1 overflow-hidden transition-all duration-1000 ease-in-out cursor-pointer
          ${hoveredSide === 'architect' ? 'opacity-30 scale-[0.98]' : 'opacity-100 scale-100'}`}
      >
        <img 
          src="https://images.unsplash.com/photo-1590483734724-38fa19dd4438?auto=format&fit=crop&q=80&w=1600" 
          alt="Master Craftsmanship"
          className={`w-full h-full object-cover transition-all duration-[2000ms] 
            ${hoveredSide === 'artisan' ? 'grayscale-0 scale-110' : 'grayscale brightness-50'}`}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 z-10">
          <span className="text-[10px] tracking-[0.8em] uppercase mb-6 font-display text-bronze">The Application</span>
          <h2 className="text-4xl md:text-7xl font-display mb-8 tracking-[0.1em] text-center">
            FOR ARTISANS:<br/>
            <span className="italic font-serif text-white/80">Master the Craft</span>
          </h2>
          <div className={`max-w-md transition-all duration-1000 ${hoveredSide === 'artisan' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-center text-xs font-lato font-light leading-loose tracking-[0.2em] uppercase text-white/60 mb-10">
              Premium aggregates, specialized tooling, and masterclass certification for the world's finest finishers.
            </p>
            <div className="flex justify-center">
              <button className="px-12 py-5 border border-bronze text-bronze text-[9px] tracking-[0.5em] uppercase hover:bg-bronze hover:text-white transition-all duration-500 font-bold">
                Access Pro Supply
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Center Divider Logo Accent */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:block">
        <div className={`w-20 h-20 border border-bronze/30 backdrop-blur-md rounded-full flex items-center justify-center transition-transform duration-700 ${hoveredSide ? 'scale-125 rotate-45' : 'scale-100'}`}>
          <div className="w-1 h-1 bg-bronze rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default DualEntrance;
