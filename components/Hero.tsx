
import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../constants';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-onyx">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-transform duration-[15000ms] ease-linear ${
              index === currentSlide ? 'scale-110' : 'scale-100'
            }`}
          />
          
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-6">
            <span className="text-[9px] tracking-[1em] uppercase font-light mb-12 animate-fade-in opacity-80 font-display">
              Architettura d'Elite
            </span>
            <h1 className="text-6xl md:text-[140px] font-display text-center mb-12 max-w-7xl leading-none tracking-[0.15em] reveal">
              {slide.title}
            </h1>
            <p className="text-xs md:text-sm tracking-[0.5em] font-lato font-light text-center max-w-2xl mb-16 opacity-70 uppercase reveal">
              {slide.subtitle}
            </p>
            <div className="flex gap-10 reveal">
              <button className="px-14 py-6 border border-white/20 bg-white/5 backdrop-blur-md text-[9px] tracking-[0.6em] uppercase hover:bg-white hover:text-black transition-all duration-1000">
                The Master Collection
              </button>
            </div>
          </div>
        </div>
      ))}
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent"></div>
        <span className="text-[8px] tracking-[0.5em] text-white/40 uppercase">Scroll</span>
      </div>
      
      <div className="absolute bottom-16 right-12 z-30 flex items-center gap-8">
        <span className="text-[9px] tracking-[0.4em] text-white/30 font-display">0{currentSlide + 1}</span>
        <div className="w-20 h-[1px] bg-white/10 relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-bronze transition-all duration-[10000ms] ease-linear"
            style={{ width: '100%' }}
            key={currentSlide}
          ></div>
        </div>
        <span className="text-[9px] tracking-[0.4em] text-white/30 font-display">0{HERO_SLIDES.length}</span>
      </div>
    </section>
  );
};

export default Hero;
