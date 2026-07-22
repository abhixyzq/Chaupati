import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/menuData';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveTab, onOpenBooking }) => {
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);

  return (
    <main className="w-full bg-[#0c0b0a] text-[#f4efe6] selection:bg-[#b89d79]/30">
      
      {/* 1. Quiet Cinematic Hero Cover */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Full Bleed Photography */}
        <div className="absolute inset-0 z-0">
          <img
            src="/cover.jpg"
            alt="Chaupati Sonepur Riverfront"
            className="w-full h-full object-cover object-[50%_30%] scale-100 transition-transform duration-[20000ms] ease-out hover:scale-105"
          />
          {/* Subtle Matte Tint */}
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/70 via-transparent to-[#0c0b0a]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6 pt-16">
          <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.45em] text-[#c9bfae]/80 block font-light">
            Sonepur Riverfront • A Unit of Taste Club
          </span>

          <h1 className="font-serif-luxury text-5xl sm:text-7xl lg:text-8xl font-light text-[#f4efe6] tracking-[0.04em] leading-[1.1] max-w-3xl mx-auto">
            Silence by the River
          </h1>

          <p className="font-sans text-xs sm:text-sm text-[#c9bfae]/70 tracking-[0.3em] uppercase font-light max-w-md mx-auto pt-2">
            Restrained Gastronomy • Natural Ambiance
          </p>

          <div className="pt-8 flex justify-center gap-6">
            <button
              onClick={() => setActiveTab('menu')}
              className="px-8 py-3.5 border border-[#b89d79]/40 hover:border-[#b89d79] text-[#f4efe6] font-sans text-[10px] tracking-[0.25em] uppercase rounded-full transition-colors duration-700"
            >
              Explore Menu
            </button>
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 text-[#c9bfae] hover:text-[#f4efe6] font-sans text-[10px] tracking-[0.25em] uppercase transition-colors duration-700"
            >
              Reserve Table
            </button>
          </div>
        </div>
      </section>

      {/* 2. Spacious Architectural Statement (Kinfolk / Aman Style) */}
      <section className="py-44 px-8 md:px-24 max-w-5xl mx-auto text-center space-y-12">
        <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#b89d79] block font-light">
          01 — Philosophy
        </span>

        <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl text-[#f4efe6] font-light leading-[1.3]">
          “We believe true luxury is not decoration. It is quiet space, natural river light, and time allowed to slow down.”
        </h2>

        <p className="font-sans text-xs sm:text-sm text-[#c9bfae]/80 leading-relaxed max-w-2xl mx-auto font-light tracking-wide pt-4">
          Perched along the historic riverbank in Sonepur, Chaupati was created as a peaceful sanctuary. Here, minimalist architecture frames the changing sunset, while authentic regional flavors are honored with quiet restraint.
        </p>
      </section>

      {/* 3. Full-Width Panoramic Photography */}
      <section className="w-full px-6 md:px-16 py-12">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-sm h-[60vh] sm:h-[75vh]">
          <img
            src="/cover.jpg"
            alt="Chaupati Grounds at Sunset"
            className="w-full h-full object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end text-[#f4efe6]">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#c9bfae]/80 font-light">
              Riverfront Open Air Terrace
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#c9bfae]/60 font-light">
              Sonepur, Bihar
            </span>
          </div>
        </div>
      </section>

      {/* 4. Quiet Editorial Expressions */}
      <section className="py-44 px-8 md:px-24 max-w-6xl mx-auto space-y-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#f4efe6]/10 pb-8">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#b89d79] block font-light mb-2">
              02 — Experience
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#f4efe6] font-light">
              Elements of the Dining Room
            </h3>
          </div>
          
          <button
            onClick={() => setActiveTab('menu')}
            className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#c9bfae] hover:text-[#f4efe6] transition-colors duration-500"
          >
            Editorial Menu →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          <div className="space-y-4">
            <span className="font-sans text-[11px] text-[#b89d79] block font-light">01</span>
            <h4 className="font-serif-luxury text-xl text-[#f4efe6] font-light">Gastronomy</h4>
            <p className="font-sans text-xs text-[#c9bfae]/80 leading-relaxed font-light">
              Rooted in Indian culinary heritage, elevated with natural ingredients, subtle botanical infusions, and seasonal discipline.
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-sans text-[11px] text-[#b89d79] block font-light">02</span>
            <h4 className="font-serif-luxury text-xl text-[#f4efe6] font-light">The Horizon</h4>
            <p className="font-sans text-xs text-[#c9bfae]/80 leading-relaxed font-light">
              Panoramic views of the river. As dusk falls, warm lantern light settles over the terrace in peaceful rhythm.
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-sans text-[11px] text-[#b89d79] block font-light">03</span>
            <h4 className="font-serif-luxury text-xl text-[#f4efe6] font-light">Atmosphere</h4>
            <p className="font-sans text-xs text-[#c9bfae]/80 leading-relaxed font-light">
              Spacious seating, visual stillness, and acoustic comfort designed to preserve private conversation and effortless calm.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Minimalist Gallery Showcase */}
      <section className="py-32 px-6 md:px-16 bg-[#11100f] border-t border-[#f4efe6]/5">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#b89d79] block font-light">
              03 — Gallery
            </span>
            <h3 className="font-serif-luxury text-3xl text-[#f4efe6] font-light">Moments by the River</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {GALLERY_IMAGES.slice(0, 4).map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedGalleryImage(img)}
                className="group relative h-80 overflow-hidden cursor-pointer bg-[#161513]"
              >
                <img
                  src={img.image}
                  alt={img.title}
                  className="w-full h-full object-cover transition-opacity duration-700 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end">
                  <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-[#b89d79]">{img.category}</span>
                  <h4 className="font-serif-luxury text-sm text-[#f4efe6] font-light mt-1">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedGalleryImage && (
        <div className="fixed inset-0 z-50 bg-[#0c0b0a]/95 backdrop-blur-md flex items-center justify-center p-6 transition-opacity duration-500">
          <div className="relative max-w-3xl w-full space-y-6">
            <button
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute top-4 right-4 text-[#f4efe6]/60 hover:text-[#f4efe6] text-xs font-sans uppercase tracking-widest p-2"
            >
              Close
            </button>
            
            <img
              src={selectedGalleryImage.image}
              alt={selectedGalleryImage.title}
              className="w-full h-[450px] object-cover"
            />
            <div className="space-y-1 text-center">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#b89d79]">{selectedGalleryImage.category}</span>
              <h3 className="font-serif-luxury text-2xl text-[#f4efe6] font-light">{selectedGalleryImage.title}</h3>
              <p className="font-sans text-xs text-[#c9bfae]/70 max-w-md mx-auto pt-1 font-light">{selectedGalleryImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
