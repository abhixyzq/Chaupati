import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#080807] text-[#f4efe6] pt-24 pb-28 border-t border-[#f4efe6]/5">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 pb-20 border-b border-[#f4efe6]/5">
          
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <Logo variant="wordmark" size="md" color="#f4efe6" />
              <span className="font-sans text-[10px] text-[#c9bfae]/60 uppercase tracking-[0.3em] block border-l border-[#f4efe6]/10 pl-3 py-0.5 font-light">
                A Unit of Taste Club
              </span>
            </div>
            <p className="font-sans text-xs text-[#c9bfae]/70 leading-relaxed max-w-sm font-light">
              Perched along the historic riverbank in Sonepur. Designed for quiet reflection, slow dining, and effortless serenity.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-[#b89d79] block font-light">
              Navigation
            </span>
            <ul className="space-y-3 font-sans text-xs text-[#c9bfae]/80 font-light">
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="hover:text-[#f4efe6] transition-colors duration-500"
                >
                  The Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="hover:text-[#f4efe6] transition-colors duration-500"
                >
                  Editorial Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('masterpieces')}
                  className="hover:text-[#f4efe6] transition-colors duration-500"
                >
                  Masterpieces
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('reserve')}
                  className="hover:text-[#f4efe6] transition-colors duration-500"
                >
                  Reservations
                </button>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-4 space-y-4 font-sans text-xs text-[#c9bfae]/80 font-light">
            <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-[#b89d79] block font-light">
              Location & Hours
            </span>
            
            <p className="leading-relaxed">
              Sonepur Riverfront Promenade, Bihar 841101, India
            </p>

            <p className="text-[#c9bfae]/60">
              Dinner Service: 18:00 — 23:30 Daily
            </p>

            <p className="text-[#c9bfae]/60">
              +91 (06158) 299-800 • concierge@chaupatiriverfront.com
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-sans text-[#c9bfae]/40 tracking-widest font-light">
          <p>© CHAUPATI RIVERFRONT. ALL RIGHTS RESERVED.</p>

          <div className="flex items-center gap-8">
            <button className="hover:text-[#f4efe6] transition-colors">Privacy</button>
            <button className="hover:text-[#f4efe6] transition-colors">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
