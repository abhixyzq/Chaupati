import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import type { MenuItem } from '../data/menuData';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onProceedToBooking: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onRemoveItem,
  onUpdateQuantity,
  onProceedToBooking
}) => {
  if (!isOpen) return null;

  const totalAmount = cart.reduce(
    (sum, c) => sum + c.item.priceNum * c.quantity,
    0
  );

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#131313]/95 backdrop-blur-2xl border-l border-[#ecc246]/20 shadow-2xl flex flex-col justify-between animate-slide-left">
      {/* Header */}
      <div className="p-6 border-b border-[#99907b]/20 flex items-center justify-between glass-panel">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#ecc246]/20 border border-[#ecc246] flex items-center justify-center text-[#ecc246]">
            <ShoppingBag size={20} />
          </div>
          <div>
            <h3 className="font-serif-luxury text-lg text-[#e5e2e1]">Tasting Bag</h3>
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#ecc246]">
              {cart.reduce((sum, c) => sum + c.quantity, 0)} Items Selected
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-[#d1c5af] hover:text-[#ecc246] transition-colors p-2 rounded-full glass-card"
        >
          <X size={20} />
        </button>
      </div>

      {/* Cart List */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {cart.length === 0 ? (
          <div className="text-center py-16 space-y-4 text-[#d1c5af]">
            <ShoppingBag size={48} className="mx-auto text-[#ecc246]/40 animate-bounce" />
            <p className="font-serif-luxury text-lg text-[#e5e2e1]">Your Tasting Bag is Empty</p>
            <p className="font-sans text-xs max-w-xs mx-auto text-[#d1c5af]/80">
              Browse our Editorial Menu to select signature dishes for pre-ordering before your arrival.
            </p>
          </div>
        ) : (
          cart.map(({ item, quantity }) => (
            <div
              key={item.id}
              className="p-4 glass-card rounded-2xl flex gap-4 items-center border border-[#99907b]/20"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#ecc246]/20"
              />

              <div className="flex-1">
                <h4 className="font-serif-luxury text-sm text-[#e5e2e1] font-bold">
                  {item.name}
                </h4>
                <span className="font-sans text-xs text-[#ecc246] block mt-0.5">
                  {item.price}
                </span>

                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-[#99907b]/30 rounded-lg overflow-hidden glass-panel">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="px-2 py-0.5 text-xs text-[#e5e2e1] hover:bg-[#ecc246] hover:text-[#241a00] transition-colors"
                    >
                      -
                    </button>
                    <span className="px-2 text-xs font-sans font-bold text-[#ecc246]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="px-2 py-0.5 text-xs text-[#e5e2e1] hover:bg-[#ecc246] hover:text-[#241a00] transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-[#ffb4ab] hover:opacity-80 transition-opacity p-1"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer & Pre-order summary */}
      {cart.length > 0 && (
        <div className="p-6 border-t border-[#99907b]/20 glass-panel space-y-4">
          <div className="space-y-2 text-xs font-sans">
            <div className="flex justify-between text-[#d1c5af]">
              <span>Tasting Menu Subtotal</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[#d1c5af]">
              <span>Service Charge & Taxes (GST 18%)</span>
              <span>₹{Math.round(totalAmount * 0.18).toLocaleString()}</span>
            </div>
            <div className="w-full h-[1px] bg-[#ecc246]/20 my-1" />
            <div className="flex justify-between text-sm font-serif-luxury font-bold text-[#ecc246]">
              <span>Estimated Total</span>
              <span>₹{Math.round(totalAmount * 1.18).toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onProceedToBooking();
            }}
            className="w-full py-4 bg-[#ecc246] text-[#241a00] font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#ffe08e] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#ecc246]/20"
          >
            <Sparkles size={16} />
            <span>Pre-order & Reserve Table</span>
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};
