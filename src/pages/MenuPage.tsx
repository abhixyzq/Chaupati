import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import type { MenuItem } from '../data/menuData';
import { Search, Plus, Check, Info, Wine } from 'lucide-react';

interface MenuPageProps {
  onAddToCart: (item: MenuItem) => void;
  onOpenBooking: () => void;
  cartItemIds: string[];
}

export const MenuPage: React.FC<MenuPageProps> = ({ onAddToCart, onOpenBooking, cartItemIds }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeItemDetails, setActiveItemDetails] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'Full Collection' },
    { id: 'signature', label: 'Chapter I — Signature' },
    { id: 'regional', label: 'Chapter II — Regional Bihar' },
    { id: 'modern', label: 'Chapter III — Modern Indian' },
    { id: 'beverages', label: 'Cellar & Elixirs' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="w-full pt-28 pb-32 min-h-screen bg-[#131313]">
      {/* Hero Header */}
      <section className="relative py-16 px-6 md:px-16 text-center border-b border-[#99907b]/15 overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#ecc246] block font-semibold">
            The Culinary Arts
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-7xl text-[#e5e2e1] font-bold">
            Editorial Menu
          </h1>
          <div className="editorial-line w-32 mx-auto my-6" />
          <p className="font-sans text-sm sm:text-base text-[#d1c5af] max-w-2xl mx-auto leading-relaxed">
            Where centuries of Gangetic culinary heritage meet modern gastronomic precision. Explore our curated selection of signature dishes, elevated regional staples, and cellar pairings.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="sticky top-20 z-30 bg-[#131313]/90 backdrop-blur-2xl border-b border-[#99907b]/15 py-4 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-sans font-medium uppercase tracking-widest transition-all whitespace-nowrap border ${
                  selectedCategory === cat.id
                    ? 'bg-[#ecc246] text-[#241a00] border-[#ecc246] shadow-md font-bold'
                    : 'bg-[#201f1f]/60 text-[#e5e2e1] border-[#99907b]/25 hover:border-[#ecc246]/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#ecc246]" />
            <input
              type="text"
              placeholder="Search dishes, spices, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
            />
          </div>

        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <p className="font-serif-luxury text-2xl text-[#e5e2e1]">No culinary items match your search</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-sans text-[#ecc246] underline uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {filteredItems.map((item) => {
              const inCart = cartItemIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="group glass-card p-6 sm:p-8 rounded-3xl border border-[#99907b]/20 hover:border-[#ecc246]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Item Image & Tags */}
                    <div className="relative h-56 rounded-2xl overflow-hidden mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-[#131313]/80 backdrop-blur-md text-[#ecc246] text-[10px] font-sans px-2.5 py-1 rounded-full uppercase tracking-wider border border-[#ecc246]/30 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Title & Price */}
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#e5e2e1] group-hover:text-[#ecc246] transition-colors font-bold">
                        {item.name}
                      </h3>
                      <span className="font-serif-luxury text-xl text-[#ecc246] font-semibold shrink-0">
                        {item.price}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="font-sans text-xs sm:text-sm text-[#d1c5af] leading-relaxed">
                      {item.description}
                    </p>

                    {/* Heritage note summary if available */}
                    {item.heritageNote && (
                      <div className="p-3 rounded-xl bg-[#201f1f]/70 border border-[#ecc246]/15 text-[11px] font-sans text-[#aeceba] space-y-1">
                        <span className="text-[#ecc246] font-bold uppercase tracking-wider block text-[9px]">
                          Heritage Note
                        </span>
                        <p className="line-clamp-2">{item.heritageNote}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-6 border-t border-[#99907b]/15 flex items-center justify-between mt-6">
                    <button
                      onClick={() => setActiveItemDetails(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-sans text-[#d1c5af] hover:text-[#ecc246] transition-colors uppercase tracking-wider"
                    >
                      <Info size={14} />
                      <span>Full Details</span>
                    </button>

                    <button
                      onClick={() => onAddToCart(item)}
                      className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                        inCart
                          ? 'bg-[#aeceba] text-[#1a3628]'
                          : 'bg-[#ecc246] text-[#241a00] hover:bg-[#ffe08e] shadow-md shadow-[#ecc246]/10'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check size={14} />
                          <span>In Tasting Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          <span>Pre-Order Dish</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Item Detail Lightbox Modal */}
      {activeItemDetails && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-6 animate-fade-in overflow-y-auto">
          <div className="relative max-w-2xl w-full glass-panel p-8 sm:p-10 rounded-3xl border border-[#ecc246]/30 my-8 space-y-6">
            <button
              onClick={() => setActiveItemDetails(null)}
              className="absolute top-6 right-6 text-[#e5e2e1] hover:text-[#ecc246] glass-card p-2 rounded-full"
            >
              ✕
            </button>

            <img
              src={activeItemDetails.image}
              alt={activeItemDetails.name}
              className="w-full h-64 object-cover rounded-2xl border border-[#ecc246]/20"
            />

            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-serif-luxury text-3xl text-[#e5e2e1] font-bold">
                  {activeItemDetails.name}
                </h3>
                <span className="font-serif-luxury text-2xl text-[#ecc246]">
                  {activeItemDetails.price}
                </span>
              </div>

              <p className="font-sans text-sm text-[#d1c5af] leading-relaxed">
                {activeItemDetails.description}
              </p>

              {activeItemDetails.heritageNote && (
                <div className="p-4 glass-card rounded-xl border border-[#ecc246]/30 space-y-1">
                  <span className="text-xs font-sans font-bold text-[#ecc246] uppercase tracking-widest">
                    Heritage & Origin Story
                  </span>
                  <p className="text-xs font-sans text-[#e5e2e1] leading-relaxed">
                    {activeItemDetails.heritageNote}
                  </p>
                </div>
              )}

              {activeItemDetails.pairing && (
                <div className="flex items-center gap-3 text-xs font-sans text-[#aeceba]">
                  <Wine size={16} className="text-[#ecc246]" />
                  <span>Sommelier Pairing: <strong>{activeItemDetails.pairing}</strong></span>
                </div>
              )}

              <div>
                <span className="font-sans text-xs uppercase tracking-widest text-[#ecc246] block mb-2 font-bold">
                  Key Ingredients
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeItemDetails.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="bg-[#201f1f] text-[#d1c5af] text-xs px-3 py-1 rounded-full border border-[#99907b]/20"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  onClick={() => {
                    onAddToCart(activeItemDetails);
                    setActiveItemDetails(null);
                  }}
                  className="flex-1 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:bg-[#ffe08e]"
                >
                  Add to Tasting Bag
                </button>
                <button
                  onClick={() => {
                    setActiveItemDetails(null);
                    onOpenBooking();
                  }}
                  className="px-6 py-4 glass-card text-[#e5e2e1] font-sans text-xs uppercase tracking-widest rounded-full hover:border-[#ecc246]"
                >
                  Book Table Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
