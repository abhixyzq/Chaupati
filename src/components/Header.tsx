import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
  onOpenConcierge: () => void;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenCart,
  onOpenConcierge,
  cartCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'The View' },
    { id: 'menu', label: 'Editorial Menu' },
    { id: 'masterpieces', label: 'Masterpieces' },
    { id: 'reserve', label: 'Reservations' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled
            ? 'h-16 bg-[#0c0b0a]/80 backdrop-blur-md border-b border-[#f4efe6]/5'
            : 'h-20 bg-gradient-to-b from-black/40 to-transparent'
        } flex justify-between items-center px-6 md:px-16`}
      >
        {/* Left Branding */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#f4efe6]/80 hover:text-[#f4efe6] transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
          
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 group text-left"
          >
            <Logo variant="wordmark" size="sm" color="#f4efe6" />
            <span className="hidden sm:inline font-sans text-[9px] text-[#c9bfae]/60 tracking-[0.3em] uppercase border-l border-[#f4efe6]/10 pl-3 py-0.5 font-light">
              Riverfront • Sonepur
            </span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`font-sans text-[11px] uppercase tracking-[0.25em] font-light transition-colors duration-500 relative py-1 ${
                activeTab === item.id
                  ? 'text-[#f4efe6]'
                  : 'text-[#f4efe6]/60 hover:text-[#f4efe6]'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#b89d79] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <button
            onClick={onOpenConcierge}
            className="hidden lg:flex items-center gap-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#c9bfae]/80 hover:text-[#f4efe6] transition-colors border border-[#f4efe6]/10 hover:border-[#f4efe6]/25 px-3.5 py-1.5 rounded-full"
          >
            <span>Concierge</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative text-[#f4efe6]/80 hover:text-[#f4efe6] p-1.5 transition-colors"
            aria-label="View bag"
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b89d79] text-[#0c0b0a] text-[9px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenBooking}
            className="hidden sm:flex items-center gap-2 px-5 py-2 border border-[#b89d79]/40 hover:border-[#b89d79] text-[#f4efe6] text-[10px] font-sans font-light tracking-[0.25em] uppercase rounded-full transition-colors duration-500"
          >
            <span>Reserve</span>
          </button>
        </div>
      </header>

      {/* Mobile Overlay Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0e0e0e]/95 backdrop-blur-3xl pt-24 px-8 flex flex-col justify-between pb-12 animate-fade-in md:hidden">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#4d4635]/30">
              <Logo variant="wordmark" size="md" color="#ecc246" />
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#ecc246]/80">
                Navigation
              </span>
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block text-left w-full font-serif-luxury text-2xl tracking-wider py-2 border-b border-[#4d4635]/30 ${
                  activeTab === item.id ? 'text-[#ecc246] italic' : 'text-[#e5e2e1]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => {
                onOpenConcierge();
                setIsMobileMenuOpen(false);
              }}
              className="block text-left w-full font-sans text-xs uppercase tracking-[0.25em] text-[#c9bfae] py-3 border-b border-[#f4efe6]/10 font-light"
            >
              Concierge
            </button>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#f4efe6]/10">
            <button
              onClick={() => {
                onOpenBooking();
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3.5 border border-[#b89d79]/40 text-[#f4efe6] text-xs font-sans font-light tracking-[0.25em] uppercase rounded-full"
            >
              Reserve Table
            </button>
            <p className="text-center text-[9px] text-[#c9bfae]/50 tracking-[0.3em] uppercase font-light">
              Chaupati Riverfront • Sonepur
            </p>
          </div>
        </div>
      )}
    </>
  );
};
