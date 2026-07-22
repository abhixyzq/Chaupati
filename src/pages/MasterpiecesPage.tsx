import React from 'react';
import { ShaderCanvas } from '../components/ShaderCanvas';
import { ArrowRight, ChevronDown, Clock } from 'lucide-react';

interface MasterpiecesPageProps {
  onOpenBooking: () => void;
  setActiveTab: (tab: string) => void;
}

export const MasterpiecesPage: React.FC<MasterpiecesPageProps> = ({ onOpenBooking, setActiveTab }) => {
  return (
    <main className="w-full bg-[#131313]">
      {/* Intro Header */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center overflow-hidden border-b border-[#99907b]/15">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <ShaderCanvas className="w-full h-full" speed={0.2} />
        </div>

        <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#ecc246] block font-semibold">
            COLLECTION 2024
          </span>
          <h1 className="font-serif-luxury text-5xl sm:text-7xl md:text-8xl text-[#e5e2e1] font-bold leading-tight">
            The Signature <br />
            <span className="italic font-normal text-[#ecc246]">Masterpieces</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#d1c5af] max-w-2xl mx-auto leading-relaxed">
            A curated gallery of culinary excellence, where seasonal heritage meets avant-garde technique. Seven plates, seven stories, rendered with royal gold leaf and Gangetic botanicals.
          </p>
          <div className="pt-8">
            <ChevronDown size={36} className="text-[#ecc246] animate-bounce mx-auto cursor-pointer" />
          </div>
        </div>
      </section>

      {/* Dish 01: Heritage Lamb & 24K Gold */}
      <section className="relative min-h-screen flex items-center py-20 overflow-hidden border-b border-[#99907b]/15">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEyItRMfOucdB292rMrs5y4lH2BeKZB6uCi_B6nYBlsuNMR6G7ok3oEulHpZ5bI7hoqEHW3puZT_N4ppjTcQr9ifnWu6ijj8q03SrEgVy9USD9L2t2pGsxdUjTxDmgiW644FQIxqAYe3ueiHV5bfPzQRhQs7GRF543FBcZwMnd7NiY6Jqrxxsc6J-fnNbItC-sVrlPI0XubSkam-zTIk2bwlpVcLLOwAcnQ1OUGfbguhjL8JCGRFhzbSG4Scj7PjtNsphY2o_AQWE"
            alt="Heritage Lamb & 24K Gold"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#ecc246] border-b border-[#ecc246]/30 pb-1 inline-block font-semibold">
                DISH 01 — SIGNATURE
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-6xl text-[#e5e2e1] font-bold">
                Heritage Lamb <br />
                <span className="text-[#ecc246] italic font-normal">&amp; 24K Edible Gold</span>
              </h2>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-[#ecc246] italic font-serif-luxury text-2xl">₹3,800</span>
                <span className="h-[1px] w-12 bg-[#99907b]/40" />
                <span className="font-sans text-xs uppercase tracking-widest text-[#d1c5af]">PEAK SEASON</span>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl max-w-xl space-y-4 border border-[#ecc246]/25">
              <h3 className="font-serif-luxury text-xl text-[#ecc246] italic font-semibold">
                The Heritage Story
              </h3>
              <p className="font-sans text-sm text-[#d1c5af] leading-relaxed">
                Sourced from the rolling hills of the heritage valley, each cut is dry-aged for 45 days. The pomegranate reduction represents the river's flow at sunset, while 24K gold leaf pays homage to the royal era of riverfront dining.
              </p>
              <button
                onClick={onOpenBooking}
                className="mt-4 px-8 py-3.5 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:bg-[#ffe08e] transition-all flex items-center gap-2"
              >
                <span>Reserve Table for Dish 01</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dish 02: Coastal Scallop & Emerald Essence */}
      <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden border-b border-[#99907b]/15 text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_BhwgC0dkwZgcme4zrFl11w5c3cQDid0Bme9OLXeBSibmfsCT0N7HFnklRW_3-BqcG1Gstqrtn0juIcYz1v6g1vB29hacREEMqD06pVPXrxln6ys-9-5tlewNcMt3ZnNGHIwqetX-5CW3MxVEnFw6_xxIIu-6GKwaZkUzM9vDKPwaaCTQSlQVCW8lsEthO0vh0fjh4f6VPN4yPHYwyWp5MvwDr7ebng7VDWPhU0IHoCU0B5bjuDlqnWKUwom0cu17t1S1-vpDvgI"
            alt="Coastal Scallop & Emerald Essence"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 space-y-6">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#ecc246] block font-semibold">
            DISH 02 — THE COAST
          </span>
          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-[#e5e2e1] font-bold">
            Coastal Scallop &amp; <br />
            <span className="italic font-normal text-[#aeceba]">Emerald Essence</span>
          </h2>
          <p className="font-serif-luxury text-xl sm:text-2xl text-[#d1c5af] italic max-w-xl mx-auto">
            "A tribute to the morning mist over the river, balancing coastal sea minerals, citrus, and absolute stillness."
          </p>
          <div className="pt-4">
            <button
              onClick={() => setActiveTab('menu')}
              className="px-8 py-3.5 glass-card text-[#e5e2e1] font-sans text-xs uppercase tracking-[0.2em] rounded-full hover:border-[#ecc246] hover:text-[#ecc246] transition-all"
            >
              Explore Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Dish 03: Wild Umami Bento Grid */}
      <section className="py-32 bg-[#0e0e0e] px-6 md:px-16 border-b border-[#99907b]/15">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#ecc246] block font-semibold">
              DISH 03 — THE FOREST
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl text-[#e5e2e1]">
              Wild Umami Morel Risotto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-2 relative group overflow-hidden rounded-3xl border border-[#99907b]/20 min-h-[300px]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDx5V2pHdDhK7c91rI92G2buBrSkyosbDd6YQkwnt13i_2ZQtBBzCAMwJk12ffU9i-3hQ0OPJo_4grsGrYwO4hQYdA9bi7_rNOlsUlf56amXQGBgiqBkAeRvXFaMhZHY6n8FDk5GH5nBx1jEEs6VeiWVUwHpqg2-8lwJKAw9OU0a5l_GZzOlMy_BFvv6LqyQ7VDvIU6utRQRQabB2P1nSW1r8BdgQnC7Lx2TxFmIoM81hoPWJgF6isup5OE_2GMJKFNS016JQ_Khs"
                alt="Foraged Earth Morel Risotto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 glass-panel border-t border-[#ecc246]/20">
                <h4 className="font-serif-luxury text-2xl text-[#ecc246] font-bold">Foraged Himalayan Earth</h4>
                <p className="font-sans text-xs text-[#d1c5af] mt-1">Morels, Black Truffle Air, and 12-Month Aged Acquerello Rice.</p>
              </div>
            </div>

            <div className="md:col-span-2 glass-panel p-10 flex flex-col justify-center rounded-3xl space-y-4 border border-[#ecc246]/20">
              <span className="font-sans text-xs uppercase tracking-widest text-[#ecc246]">Dawn Foraging Craft</span>
              <h3 className="font-serif-luxury text-3xl text-[#e5e2e1]">Architectural Study in Scent</h3>
              <p className="font-sans text-sm text-[#d1c5af] leading-relaxed">
                Our chefs forage Himalayan wild morels directly after the first seasonal rains. Simmered slowly with kalonji butter and organic cow's milk ghee, this dish is an architectural study in natural earthy umami.
              </p>
              <div className="flex items-center gap-4 text-xs font-sans text-[#aeceba]">
                <Clock size={16} className="text-[#ecc246]" />
                <span>Prep: 30 Mins • Slow Simmer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dish 04: Glacial Trout & Caviar Clouds with Live WebGL Shader */}
      <section className="relative min-h-screen py-32 flex items-center justify-center px-6 md:px-16 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <ShaderCanvas className="w-full h-full" speed={0.3} />
        </div>

        <div className="relative z-10 glass-panel p-8 sm:p-16 rounded-3xl max-w-4xl mx-auto text-center space-y-8 border border-[#ecc246]/30 shadow-2xl">
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#ecc246] block font-semibold">
            DISH 04 — THE RIVER CATCH
          </span>
          
          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-[#e5e2e1] italic font-bold">
            Glacial Trout &amp; <br />
            <span className="text-[#ecc246] not-italic">Caviar Clouds</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#d1c5af] leading-relaxed max-w-2xl mx-auto">
            Cold-smoked over aged cherry wood, our river trout arrives with a delicate cloud of lemon-infused air and a generous serving of Ossetra caviar. The WebGL liquid currents behind reflect the river where this culinary story begins.
          </p>

          <div className="pt-6 flex flex-wrap justify-center gap-8 border-t border-[#99907b]/20">
            <div className="text-center">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#ecc246]">ESTIMATED PREP</span>
              <p className="font-serif-luxury text-xl text-[#e5e2e1]">48 HOURS</p>
            </div>
            <div className="text-center border-l border-[#99907b]/30 pl-8">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#ecc246]">SOMMELIER PAIRING</span>
              <p className="font-serif-luxury text-xl text-[#e5e2e1]">DOM PÉRIGNON 2013</p>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={onOpenBooking}
              className="px-10 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] shadow-xl shadow-[#ecc246]/20"
            >
              Book Table to Sample Dish 04
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
