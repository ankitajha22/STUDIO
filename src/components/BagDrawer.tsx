import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Plus, Minus, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const [giftBox, setGiftBox] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        onClearBag();
        setCheckoutComplete(false);
        onClose();
      }, 2500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#faf9f6] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-black/[0.06] flex items-center justify-between">
            <div>
              <span className="text-[10px] tracking-[0.28em] font-sans text-neutral-500 uppercase block">
                CURATED SELECTION
              </span>
              <h2 className="font-serif-luxury text-2xl text-neutral-950 font-normal">
                Shopping Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              id="btn-close-bag-drawer"
              onClick={onClose}
              className="p-2 text-neutral-600 hover:text-neutral-950 transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {checkoutComplete ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-neutral-900 mx-auto stroke-[1.5]" />
                <h3 className="font-serif-luxury text-2xl text-neutral-950">
                  Order Reserved
                </h3>
                <p className="text-xs text-neutral-600 font-sans leading-relaxed max-w-xs mx-auto">
                  Your curated luxury pieces are being prepared by our Milan atelier with complimentary white-glove packaging.
                </p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <p className="font-serif-luxury text-xl text-neutral-700">
                  Your bag is empty
                </p>
                <p className="text-xs text-neutral-500 font-sans max-w-xs mx-auto">
                  Explore our seasonal anthologies and add pieces to your curated bag.
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  id={`bag-item-${item.id}`}
                  className="flex space-x-4 pb-6 border-b border-black/[0.06]"
                >
                  <div className="w-20 h-24 bg-[#f2f1ee] overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif-luxury text-base text-neutral-950">
                          {item.product.name}
                        </h4>
                        <button
                          id={`btn-remove-bag-item-${item.id}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="text-neutral-400 hover:text-neutral-900 text-xs p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] tracking-[0.18em] font-sans text-neutral-500 uppercase mt-0.5">
                        SIZE: {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-black/[0.1] bg-white">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-sans font-medium text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 text-neutral-600 hover:text-neutral-950 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-sans text-sm font-medium text-neutral-950">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Checkout */}
          {cartItems.length > 0 && !checkoutComplete && (
            <div className="p-6 border-t border-black/[0.06] bg-white/70 space-y-4">
              {/* Complimentary gift packaging */}
              <div
                onClick={() => setGiftBox(!giftBox)}
                className="flex items-center justify-between p-3 bg-[#f6f5f1] text-[11px] font-sans text-neutral-800 cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Complimentary Atelier Gift Box & Ribbon</span>
                </div>
                <input
                  type="checkbox"
                  checked={giftBox}
                  onChange={() => {}}
                  className="accent-neutral-950 cursor-pointer"
                />
              </div>

              {/* Pricing breakdown */}
              <div className="space-y-1.5 text-xs font-sans">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Express Courier (Global)</span>
                  <span className="text-neutral-950 font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between text-neutral-950 font-medium text-sm pt-2 border-t border-black/[0.06]">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="btn-proceed-checkout"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-neutral-950 text-[#faf9f6] text-[11px] font-sans font-medium tracking-[0.28em] py-4 hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center space-x-2"
              >
                {isCheckingOut ? (
                  <span>AUTHORIZING...</span>
                ) : (
                  <>
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-neutral-500 font-sans">
                <ShieldCheck className="w-3.5 h-3.5 text-neutral-700" />
                <span>Encrypted 256-bit Couture Transaction</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
