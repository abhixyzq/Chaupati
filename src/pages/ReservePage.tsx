import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Wine, Anchor, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReservePageProps {
  onOpenBookingModal: () => void;
  selectedGuests: number;
  setSelectedGuests: (num: number) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
}

export const ReservePage: React.FC<ReservePageProps> = ({
  onOpenBookingModal,
  selectedGuests,
  setSelectedGuests,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime
}) => {
  const [eventFullName, setEventFullName] = useState('');
  const [eventEmail, setEventEmail] = useState('');
  const [eventType, setEventType] = useState('');
  const [eventNotes, setEventNotes] = useState('');
  const [eventSubmitted, setEventSubmitted] = useState(false);

  const handleEventInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setEventSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      colors: ['#ecc246', '#aeceba', '#ffe08e']
    });
  };

  return (
    <main className="w-full pt-28 pb-32 min-h-screen bg-[#131313]">
      {/* Hero Visual Section */}
      <section className="px-6 md:px-16 mb-20">
        <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlFkzmzPJnhNZrwlYLEQ_mPQyRQMQEjwLV9KpeT0l-r-AZ_flLcGsND5dm8rSEyCLqnIz0_na0jrATVyuZOcKM0oPuW9jkuOZCac5PNH9djFO3FMKD433i09PAEsCSxRgG7PIKwdvz2KeyJ1bPGzU7eZUQV7ytEar34tLCYZ2T6mFrvwLavrx6581wI2gohp_eBwh3ns4jwLSoiNoj4QSBpf2ubFk7ikBJEqFdvsm5FRD1pbyyx4JFehpaiJ78rSaL6YFJS3Z7ju8"
            alt="Luxury Dining Room at Dusk"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/40 to-transparent" />
          
          <div className="absolute bottom-10 left-8 sm:left-12 max-w-2xl space-y-4">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#ecc246] block font-semibold">
              Exclusivity Assured
            </span>
            <h1 className="font-serif-luxury text-4xl sm:text-6xl text-[#e5e2e1] font-bold">
              A Table by the Water
            </h1>
            <p className="font-sans text-sm text-[#d1c5af] max-w-lg leading-relaxed">
              Secure your journey through the flavors of the riverfront. Every reservation is a curated moment of architectural stillness, fine dining, and heritage hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* Main Reservation Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Reservation Card Form Trigger */}
        <div className="md:col-span-7 space-y-8">
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#ecc246]/20 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-sans text-xs uppercase tracking-widest text-[#ecc246] block">
                  Online Booking System
                </span>
                <h2 className="font-serif-luxury text-3xl text-[#e5e2e1] font-bold mt-1">
                  Dining Reservation
                </h2>
              </div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#aeceba] border border-[#8fae9b]/30 px-3 py-1 rounded-full">
                Step 01 / 02
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Date Selector */}
              <div>
                <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                />
              </div>

              {/* Time Selector */}
              <div>
                <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                  Preferred Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                >
                  <option value="18:00 (Sunset)" className="bg-[#201f1f]">18:00 — Sunset Service</option>
                  <option value="19:00" className="bg-[#201f1f]">19:00</option>
                  <option value="19:30" className="bg-[#201f1f]">19:30</option>
                  <option value="20:00" className="bg-[#201f1f]">20:00</option>
                  <option value="20:30" className="bg-[#201f1f]">20:30</option>
                  <option value="21:00" className="bg-[#201f1f]">21:00</option>
                </select>
              </div>

              {/* Guest Count */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                  Party Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5, 6, 8].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSelectedGuests(num)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-sans font-bold transition-all border ${
                        selectedGuests === num
                          ? 'bg-[#ecc246] text-[#241a00] border-[#ecc246]'
                          : 'bg-[#201f1f] text-[#e5e2e1] border-[#99907b]/25 hover:border-[#ecc246]/50'
                      }`}
                    >
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenBookingModal}
                className="w-full py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all shadow-xl shadow-[#ecc246]/20 flex items-center justify-center gap-2"
              >
                <Sparkles size={16} />
                <span>Check Live Availability & Book</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Features */}
        <div className="md:col-span-5 space-y-8">
          <div className="glass-panel p-8 rounded-3xl border border-[#ecc246]/20 space-y-4">
            <h3 className="font-serif-luxury text-xl text-[#ecc246] font-bold flex items-center gap-2">
              <Sparkles size={20} />
              The Chaupati Dining Experience
            </h3>
            <p className="font-sans text-xs text-[#d1c5af] leading-relaxed">
              Our evening service is a choreographed journey through five courses, designed to mirror the river's ebb and flow.
            </p>

            <ul className="space-y-3 font-sans text-xs text-[#e5e2e1] pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#ecc246] shrink-0 mt-0.5" />
                <span>Prime riverfront window seating guaranteed for sunset bookings before 19:00.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#ecc246] shrink-0 mt-0.5" />
                <span>Complimentary luxury valet service included with all reservations.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#ecc246] shrink-0 mt-0.5" />
                <span>Dedicated sommelier and dietary customization available upon request.</span>
              </li>
            </ul>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-52 border border-[#99907b]/20">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtBr06kh6g2UxAFf8X87ckal-56rG3B5N6KKC77bBoCG40bdFx5EtwbV9Uv7MVauUR_RvIbo07menr7AylXc9CkyrfI-PjLWfclZmYmCRG47z-CcpSwNfSN_LMZ5U9eCuHMTw5Iezlre3FhsJOL3VjFzeS48qkOnAufmk-53A8EyQNStG80BQwgNxbgQ6czK7zfZ04ZQu0G31ininE6C1C5rAt-PMMKjxKPSgSpUkh9mWZ7l7aLlFgyaWE9G-dPYMXByug4gd3ob0"
              alt="Champagne Toast"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#ecc246]">Cellar Selection</span>
              <p className="font-serif-luxury text-sm text-[#e5e2e1] font-semibold">Vintage Dom Pérignon 2013 & Saffron Hydrosol Toast</p>
            </div>
          </div>
        </div>

      </section>

      {/* Private Gatherings & Event Inquiry Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 mt-32 border-t border-[#99907b]/15 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-[#ecc246] block font-semibold">
              Bespoke Events
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl text-[#e5e2e1] font-bold leading-tight">
              Private Gatherings &amp; Excursions
            </h2>
            <p className="font-sans text-sm text-[#d1c5af] leading-relaxed">
              From intimate wine cellar tastings to full terrace buyouts and teak boat cruises, our riverfront events team crafts bespoke experiences for your most significant milestones.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-[#99907b]/20">
                <div className="w-10 h-10 rounded-full bg-[#ecc246]/15 text-[#ecc246] flex items-center justify-center shrink-0">
                  <Wine size={20} />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-base text-[#e5e2e1] font-bold">The Reserve Cellar</h4>
                  <p className="font-sans text-xs text-[#d1c5af]">Intimate dining for up to 12 guests amongst 800+ vintages.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 glass-card p-4 rounded-2xl border border-[#99907b]/20">
                <div className="w-10 h-10 rounded-full bg-[#ecc246]/15 text-[#ecc246] flex items-center justify-center shrink-0">
                  <Anchor size={20} />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-base text-[#e5e2e1] font-bold">The River Deck & Boat Cruise</h4>
                  <p className="font-sans text-xs text-[#d1c5af]">Outdoor terrace & teak boat cruises hosting up to 40 guests.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-12 rounded-3xl border-l-4 border-l-[#ecc246] border border-[#99907b]/20">
              <h3 className="font-serif-luxury text-2xl text-[#e5e2e1] font-bold mb-6">
                Event & Private Dining Inquiry
              </h3>

              {eventSubmitted ? (
                <div className="text-center py-10 space-y-4 text-[#aeceba]">
                  <CheckCircle2 size={48} className="mx-auto text-[#ecc246] animate-bounce" />
                  <h4 className="font-serif-luxury text-xl text-[#e5e2e1]">Inquiry Received</h4>
                  <p className="font-sans text-xs max-w-sm mx-auto text-[#d1c5af]">
                    Thank you, {eventFullName || 'Honored Guest'}. Our Head Event Curator will reach out to you within 4 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEventInquiry} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Princess Ananya"
                        value={eventFullName}
                        onChange={(e) => setEventFullName(e.target.value)}
                        className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="email@domain.com"
                        value={eventEmail}
                        onChange={(e) => setEventEmail(e.target.value)}
                        className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                      Nature of Event / Celebration
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Private River Deck Sunset Anniversary"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans uppercase tracking-widest text-[#ecc246] mb-2 font-semibold">
                      Special Requests or Visions
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share your guest count, catering visions, live music requests..."
                      value={eventNotes}
                      onChange={(e) => setEventNotes(e.target.value)}
                      className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all flex items-center gap-2"
                  >
                    <Send size={16} />
                    <span>Send Event Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};
