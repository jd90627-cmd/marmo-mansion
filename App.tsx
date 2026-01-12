import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Hero from './components/Hero';
import DualEntrance from './components/DualEntrance';
import ProductGallery from './components/ProductGallery';
import Footer from './components/Footer';
import ConciergeChat from './components/ConciergeChat';

// ✨ 修正後的資料規格：直接對應 Strapi 5 的簡潔結構
interface MasterpieceData {
  id: number;
  documentId: string;
  Name: string;
  Tagline: string;
  Description: string;
  // 注意這裡：Image 直接就是一個陣列，沒有 data 包裝了
  Image: {
    id: number;
    url: string;
  }[] | null;
}

const App: React.FC = () => {
  const [masterpieces, setMasterpieces] = useState<MasterpieceData[]>([]);

  useEffect(() => {
    axios.get('http://localhost:1337/api/masterpieces?populate=*')
      .then(response => {
        console.log("Cargo Arrived:", response.data.data); 
        setMasterpieces(response.data.data);
      })
      .catch(error => {
        console.error("Shipping Error:", error);
      });
  }, []);

  return (
    <div className="min-h-screen relative bg-alabaster">
      <div className="marble-bg"></div>
      
      <Header />
      
      <main>
        <Hero />

        {/* =========================================================================
            ✨ 總監專屬動態展廳 (New Arrivals)
           ========================================================================= */}
        {masterpieces.length > 0 && (
          <section className="py-32 px-6 bg-white/5 relative z-20 border-b border-bronze/10">
             <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <span className="text-[10px] tracking-[0.6em] uppercase text-bronze font-bold block mb-4">
                    Live from the Vault
                  </span>
                  <h2 className="text-4xl md:text-6xl font-display text-onyx">
                    NEW ARRIVALS
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  {masterpieces.map((item) => {
                    // ✨ 關鍵修正：直接從 item.Image[0] 拿資料
                    const hasImage = item.Image && item.Image.length > 0;
                    const imageUrl = hasImage 
                      ? `http://localhost:1337${item.Image![0].url}`
                      : 'https://via.placeholder.com/800x600?text=No+Image';

                    return (
                      <div key={item.id} className="group cursor-pointer">
                        {/* 圖片區塊 */}
                        <div className="relative overflow-hidden aspect-[4/3] mb-8 shadow-2xl">
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-700 z-10"></div>
                           <img 
                              src={imageUrl} 
                              alt={item.Name}
                              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                           />
                        </div>
                        
                        {/* 文字區塊 */}
                        <div className="text-center md:text-left">
                           <span className="text-xs text-bronze tracking-[0.3em] uppercase block mb-3 font-serif italic">
                             {item.Tagline || "Italian Masterpiece"}
                           </span>
                           <h3 className="text-3xl font-display text-onyx mb-4 group-hover:text-bronze transition-colors duration-500">
                             {item.Name}
                           </h3>
                           <p className="text-gray-500 font-lato font-light leading-relaxed text-sm max-w-md">
                             {item.Description}
                           </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
             </div>
          </section>
        )}
        {/* ========================================================================= */}
        
        {/* 保留原本的 Heritage 區塊 */}
        <section id="heritage" className="py-60 px-6 flex flex-col items-center justify-center text-center bg-transparent relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-48 bg-gradient-to-b from-bronze/30 to-transparent"></div>
          <div className="max-w-5xl relative z-10 reveal">
            <span className="text-[10px] tracking-[1em] uppercase text-bronze font-bold mb-16 block font-display">Filosofia Italiana</span>
            <h2 className="text-6xl md:text-[100px] font-display mb-20 leading-[1.0] tracking-[0.1em] text-onyx">
              MATERIA <br/> <span className="italic font-serif text-gray-300">DIVENTA</span> <br/> SPIRITO
            </h2>
            <div className="w-24 h-[1px] bg-bronze/40 mx-auto mb-16"></div>
            <p className="text-sm md:text-xl font-lato font-light text-gray-400 leading-loose tracking-[0.2em] max-w-3xl mx-auto italic uppercase opacity-60">
              Our mineral surfaces are not merely decor—they are the physical preservation of Roman geological history, refined for the architectural legacy of tomorrow.
            </p>
          </div>
        </section>

        <DualEntrance />
        <ProductGallery />

        {/* 保留原本的 Academy 區塊 */}
        <section id="academy" className="relative h-screen overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=2000" 
            alt="Atelier" 
            className="w-full h-full object-cover grayscale brightness-[0.4] transition-transform duration-[10000ms] group-hover:scale-110"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-24 border border-white/5 backdrop-blur-3xl bg-black/20 max-w-3xl">
              <span className="text-[10px] tracking-[0.8em] uppercase text-bronze mb-12 block font-display">L'Accademia Romana</span>
              <h3 className="text-5xl md:text-8xl font-display text-white mb-10 tracking-widest">THE ATELIER</h3>
              <p className="text-xs tracking-[0.4em] text-white/50 uppercase mb-16 leading-[2.5] font-lato font-light">
                Immerse yourself in the sanctuary of traditional craftsmanship. Book a private consultation with our master finishers.
              </p>
              <div className="flex flex-col md:flex-row gap-8 justify-center">
                <button className="px-16 py-6 bg-white text-black text-[9px] tracking-[0.6em] uppercase hover:bg-bronze hover:text-white transition-all duration-1000 font-bold">
                  Schedule Private Viewing
                </button>
                <button className="px-16 py-6 border border-white/20 text-white text-[9px] tracking-[0.6em] uppercase hover:bg-white/10 transition-all duration-1000">
                  Request Portfolio
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ConciergeChat />
    </div>
  );
};

export default App;