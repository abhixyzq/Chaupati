import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ReservationBar } from './components/ReservationBar';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import type { CartItem } from './components/CartDrawer';
import { ConciergeChat } from './components/ConciergeChat';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { MasterpiecesPage } from './pages/MasterpiecesPage';
import { ReservePage } from './pages/ReservePage';
import type { MenuItem } from './data/menuData';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  // Reservation details state
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState('19:30');

  // Tasting Bag Cart State
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== id));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.item.id === id) {
            const newQty = c.quantity + delta;
            return newQty > 0 ? { ...c, quantity: newQty } : null;
          }
          return c;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const cartItemIds = cart.map((c) => c.item.id);

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col justify-between selection:bg-[#ecc246]/30 selection:text-[#ecc246]">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={() => setIsBookingModalOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConcierge={() => setIsConciergeOpen(true)}
        cartCount={cartCount}
      />

      {/* Main Content Router View */}
      <div className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            setActiveTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenBooking={() => setIsBookingModalOpen(true)}
          />
        )}

        {activeTab === 'menu' && (
          <MenuPage
            onAddToCart={handleAddToCart}
            onOpenBooking={() => setIsBookingModalOpen(true)}
            cartItemIds={cartItemIds}
          />
        )}

        {activeTab === 'masterpieces' && (
          <MasterpiecesPage
            onOpenBooking={() => setIsBookingModalOpen(true)}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'reserve' && (
          <ReservePage
            onOpenBookingModal={() => setIsBookingModalOpen(true)}
            selectedGuests={selectedGuests}
            setSelectedGuests={setSelectedGuests}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
          />
        )}
      </div>

      {/* Footer */}
      <Footer
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={() => setIsBookingModalOpen(true)}
      />

      {/* Sticky Bottom Glassmorphism Reservation Bar */}
      <ReservationBar
        onOpenBooking={() => setIsBookingModalOpen(true)}
        selectedGuests={selectedGuests}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
      />

      {/* Modals & Drawers */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        selectedGuests={selectedGuests}
        setSelectedGuests={setSelectedGuests}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onProceedToBooking={() => setIsBookingModalOpen(true)}
      />

      <ConciergeChat
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
      />
    </div>
  );
}

export default App;
