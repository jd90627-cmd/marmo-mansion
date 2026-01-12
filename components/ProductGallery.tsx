
import React from 'react';
import { PRODUCTS } from '../constants';

const ProductGallery: React.FC = () => {
  return (
    <section id="collections" className="py-40 px-6 md:px-20 bg-alabaster">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col items-center mb-32">
          <span className="text-[10px] tracking-[0.8em] uppercase text-bronze font-bold mb-6 font-display">The Art of Finish</span>
          <h2 className="text-5xl md:text-8xl font-serif mb-12 italic tracking-tight">The Gallery</h2>
          <p className="text-sm font-lato text-gray-500 max-w-lg text-center leading-relaxed tracking-wider opacity-60">
            A curated selection of mineral excellence, where each texture is a physical manifestation of light and time.
          </p>
        </div>

        {/* Masonry-style Offset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-12 gap-y-32">
          {PRODUCTS.map((product, index) => {
            // Define unique offsets for an art gallery look
            const colSpan = index % 3 === 0 ? 'lg:col-span-5' : index % 3 === 1 ? 'lg:col-span-4' : 'lg:col-span-3';
            const offset = index % 2 === 1 ? 'lg:translate-y-24' : '';
            
            return (
              <div 
                key={product.id} 
                className={`group flex flex-col ${colSpan} ${offset} transition-transform duration-[2000ms] hover:-translate-y-2`}
              >
                <div className="relative overflow-hidden aspect-[4/5] bg-[#E8E6DD] shadow-2xl">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:scale-110 group-hover:grayscale-0 transition-all duration-[2000ms] cubic-bezier(0.2, 1, 0.3, 1)"
                  />
                  <div className="absolute inset-0 bg-onyx/0 group-hover:bg-onyx/20 transition-colors duration-700"></div>
                  
                  {/* Decorative Frame Line */}
                  <div className="absolute inset-6 border border-white/0 group-hover:border-white/20 transition-all duration-1000 pointer-events-none"></div>
                  
                  <button className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white text-black px-10 py-4 text-[9px] tracking-[0.4em] uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 font-bold hover:bg-bronze hover:text-white">
                    Acquire Sample
                  </button>
                </div>
                
                <div className="mt-12 text-left">
                  <div className="flex items-baseline justify-between mb-4 border-b border-gray-200 pb-4">
                    <p className="text-[10px] tracking-[0.4em] uppercase text-bronze font-bold font-display">{product.category}</p>
                    <span className="text-[10px] tracking-widest text-gray-400 font-lato">${product.price} USD</span>
                  </div>
                  <h3 className="text-3xl font-serif mb-4 italic leading-tight group-hover:text-bronze transition-colors duration-500">{product.name}</h3>
                  <p className="text-xs text-gray-400 font-lato font-light leading-loose max-w-xs opacity-80 mb-6">
                    {product.description}
                  </p>
                  <a href="#" className="text-[9px] tracking-[0.4em] uppercase font-bold border-b border-bronze/30 pb-1 hover:border-bronze transition-all">Details</a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-60 relative">
          {/* Subtle architectural background text */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-display opacity-[0.02] pointer-events-none whitespace-nowrap">
            COLLEZIONE
          </span>
          <button className="border border-onyx px-20 py-8 text-[10px] tracking-[0.6em] uppercase hover:bg-onyx hover:text-white transition-all duration-700 font-display relative z-10">
            The Complete Anthology
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
