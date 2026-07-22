import React from 'react';

interface ReservationBarProps {
  onOpenBooking: () => void;
  selectedGuests: number;
  selectedDate: string;
  selectedTime: string;
}

export const ReservationBar: React.FC<ReservationBarProps> = ({
  onOpenBooking,
  selectedGuests,
  selectedTime
}) => {
  return (
    <aside aria-label="Floating reservation toolbar" className="fixed bottom-8 left-0 right-0 w-full z-40 px-4 pointer-events-none">
      <div className="max-w-md mx-auto bg-[#0c0b0a]/85 backdrop-blur-xl border border-[#f4efe6]/10 p-2 rounded-full flex items-center justify-between pointer-events-auto shadow-2xl transition-opacity duration-700">
        
        <div className="pl-5 flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b89d79]" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#c9bfae] font-light">
            {selectedGuests} Guests • {selectedTime || 'Sunset Dining'}
          </span>
        </div>

        <button
          onClick={onOpenBooking}
          className="px-5 py-2 border border-[#b89d79]/40 hover:border-[#b89d79] text-[#f4efe6] font-sans text-[10px] tracking-[0.2em] uppercase rounded-full transition-colors duration-500"
        >
          Reserve
        </button>
      </div>
    </aside>
  );
};
