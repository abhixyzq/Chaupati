import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGuests: number;
  setSelectedGuests: (num: number) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedGuests,
  setSelectedGuests,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Sunset Dining');
  const [specialRequest, setSpecialRequest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  if (!isOpen) return null;

  const timeSlots = ['18:00 (Sunset)', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];
  const occasions = ['Sunset Dining', 'Anniversary', 'Birthday Celebration', 'Business Engagement', 'Romantic Excursion'];

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const randomRef = 'CHP-' + Math.floor(100000 + Math.random() * 900000);
      setBookingReference(randomRef);
      setStep(3);

      // Trigger Luxury Gold Confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ecc246', '#ffe08e', '#c9a227', '#ffffff']
      });
    }, 1200);
  };

  const resetForm = () => {
    setStep(1);
    setBookingReference('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0e0e0e]/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#ecc246]/20 my-8">
        
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-6 right-6 text-[#d1c5af] hover:text-[#ecc246] transition-colors p-2 rounded-full glass-card"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="mb-8">
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#ecc246] block mb-2">
            Chaupati • Riverfront Sanctuary
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#e5e2e1]">
            {step === 3 ? 'Reservation Confirmed' : 'Reserve Your Table'}
          </h2>
          <p className="font-sans text-xs text-[#d1c5af] mt-1">
            {step === 1 && 'Step 01 / 02 — Select Date, Party & Preferred Time'}
            {step === 2 && 'Step 02 / 02 — Guest Details & Special Requests'}
            {step === 3 && 'Your sanctuary by the river awaits.'}
          </p>
        </div>

        {/* Step 1: Selection */}
        {step === 1 && (
          <div className="space-y-8">
            {/* Guests Selector */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.2em] text-[#ecc246] mb-3">
                Party Size (Guests)
              </label>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5, 6, 8].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedGuests(num)}
                    className={`flex-1 min-w-[50px] py-3 rounded-xl text-xs font-sans font-bold transition-all border ${
                      selectedGuests === num
                        ? 'bg-[#ecc246] text-[#241a00] border-[#ecc246] shadow-lg shadow-[#ecc246]/20'
                        : 'bg-[#201f1f]/80 text-[#e5e2e1] border-[#99907b]/30 hover:border-[#ecc246]/60'
                    }`}
                  >
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.2em] text-[#ecc246] mb-3">
                Reservation Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.2em] text-[#ecc246] mb-3">
                Preferred Dining Time
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`py-3 px-2 rounded-xl text-xs font-sans font-medium transition-all border ${
                      selectedTime === slot
                        ? 'bg-[#ecc246] text-[#241a00] border-[#ecc246] shadow-md'
                        : 'bg-[#201f1f]/80 text-[#e5e2e1] border-[#99907b]/30 hover:border-[#ecc246]/60'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion Selection */}
            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.2em] text-[#ecc246] mb-3">
                Dining Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
              >
                {occasions.map((occ) => (
                  <option key={occ} value={occ} className="bg-[#201f1f] text-[#e5e2e1]">
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full sm:w-auto px-8 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all"
              >
                Proceed to Guest Details
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Form Details */}
        {step === 2 && (
          <form onSubmit={handleCompleteBooking} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-sans uppercase tracking-[0.15em] text-[#ecc246] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maharaja Vikramaditya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans uppercase tracking-[0.15em] text-[#ecc246] mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@luxury.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.15em] text-[#ecc246] mb-2">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-sans uppercase tracking-[0.15em] text-[#ecc246] mb-2">
                Special Requests or Dietary Requirements
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Window riverside view, gold leaf anniversary cake..."
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                className="w-full py-3 px-4 rounded-xl glass-card text-xs font-sans text-[#e5e2e1] border border-[#99907b]/30 focus:border-[#ecc246] focus:outline-none resize-none"
              />
            </div>

            {/* Summary preview */}
            <div className="p-4 glass-card rounded-2xl border border-[#ecc246]/20 text-xs font-sans space-y-1">
              <span className="text-[#ecc246] font-bold block mb-1">Reservation Summary</span>
              <p className="text-[#d1c5af]">
                {selectedGuests} Guests • {selectedDate || 'Today'} • {selectedTime}
              </p>
              <p className="text-[#d1c5af]/80">Occasion: {occasion}</p>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-4 glass-card text-[#e5e2e1] font-sans text-xs uppercase tracking-widest rounded-full hover:bg-[#2a2a2a]"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Checking Availability...</span>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Confirm Booking</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success Confirmation */}
        {step === 3 && (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 bg-[#ecc246]/20 border border-[#ecc246] text-[#ecc246] rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 size={36} />
            </div>

            <div className="space-y-2">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#ecc246]">
                Reference ID: {bookingReference}
              </span>
              <h3 className="font-serif-luxury text-2xl text-[#e5e2e1]">
                We Look Forward to Welcoming You, {name || 'Honored Guest'}
              </h3>
              <p className="font-sans text-xs text-[#d1c5af] max-w-md mx-auto leading-relaxed">
                A confirmation summary has been dispatched to <span className="text-[#ecc246]">{email || 'your email'}</span>. Our riverfront concierge team will have your table prepared.
              </p>
            </div>

            <div className="p-6 glass-card rounded-2xl max-w-md mx-auto text-left text-xs font-sans space-y-3 border border-[#ecc246]/20">
              <div className="flex items-center gap-2 text-[#ecc246] font-bold uppercase tracking-widest text-[10px]">
                <Award size={14} />
                <span>Complimentary Valet & Concierge Included</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[#e5e2e1]">
                <div>
                  <span className="text-[#d1c5af] block text-[10px]">GUESTS</span>
                  <span>{selectedGuests} Persons</span>
                </div>
                <div>
                  <span className="text-[#d1c5af] block text-[10px]">TIME</span>
                  <span>{selectedTime}</span>
                </div>
                <div>
                  <span className="text-[#d1c5af] block text-[10px]">DATE</span>
                  <span>{selectedDate || 'Today'}</span>
                </div>
                <div>
                  <span className="text-[#d1c5af] block text-[10px]">LOCATION</span>
                  <span>Sonepur Riverfront</span>
                </div>
              </div>
            </div>

            <button
              onClick={resetForm}
              className="px-10 py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all"
            >
              Done & Return
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
