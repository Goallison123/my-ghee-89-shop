import React, { useState } from 'react';
import { CartItem, StoreConfig } from '../types';
import { formatCurrency, generateWhatsAppCartLink } from '../utils/whatsapp';
import { ShoppingBag, X, Trash2, ArrowRight, Tag, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  config: StoreConfig;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  config
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [customerNote, setCustomerNote] = useState('');

  const rawSubtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((rawSubtotal * discountPercent) / 100);
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'ATELIER20' || promoCode.toUpperCase() === 'SILK20') {
      setDiscountPercent(20);
    } else if (promoCode.toUpperCase() === 'HEIRLOOM10') {
      setDiscountPercent(10);
    } else {
      alert('Invalid Promo Code. Try "ATELIER20" or "HEIRLOOM10"');
    }
  };

  const whatsappCheckoutLink = generateWhatsAppCartLink(items, finalTotal, config, customerNote);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-stone-200 text-slate-900 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#FAF9F6]">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              <h2 className="text-base font-bold text-slate-900 font-serif uppercase tracking-wider">
                Atelier Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-900 p-1 rounded-lg bg-stone-100 hover:bg-stone-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center mx-auto text-slate-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-sm text-slate-800 font-medium">Your shopping bag is empty.</p>
                <p className="text-xs text-slate-500">Explore our Mulberry Silk, Handspun Linen, and Heirloom Apparel.</p>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F5F3EF] p-3.5 rounded-2xl border border-stone-200 flex items-center space-x-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-20 object-cover object-top rounded-xl border border-stone-200 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="text-xs font-bold text-slate-900 truncate font-serif">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center space-x-1.5 flex-wrap gap-1">
                      {item.selectedSize && (
                        <span className="text-[10px] text-slate-800 bg-white border border-stone-300 px-2 py-0.5 rounded font-bold">
                          Size: {item.selectedSize}
                        </span>
                      )}
                      {item.selectedColor && (
                        <span className="text-[10px] text-slate-700 bg-stone-100 border border-stone-200 px-2 py-0.5 rounded">
                          {item.selectedColor}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900">
                      {formatCurrency(item.product.price, config.currencySymbol)}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center space-x-1.5 bg-white px-2 py-1 rounded-xl border border-stone-300">
                    <button
                      onClick={() => onUpdateQuantity(idx, -1)}
                      className="text-slate-600 hover:text-slate-900 font-bold text-xs px-1"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-slate-900 w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(idx, 1)}
                      className="text-slate-600 hover:text-slate-900 font-bold text-xs px-1"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-[#FAF9F6] space-y-3">
              
              {/* Promo Code Input */}
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo Code (e.g. ATELIER20)"
                    className="w-full bg-white border border-stone-300 text-xs rounded-xl pl-8 pr-3 py-2 text-slate-800 focus:outline-none focus:border-slate-800 uppercase"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold px-3 py-2 rounded-xl text-xs"
                >
                  Apply
                </button>
              </div>

              {/* Customer Note */}
              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Custom fitting note or request (optional)..."
                className="w-full bg-white border border-stone-300 text-xs rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-slate-800"
              />

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs pt-2 border-t border-stone-200">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(rawSubtotal, config.currencySymbol)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount ({discountPercent}%):</span>
                    <span>-{formatCurrency(discountAmount, config.currencySymbol)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-[#0F172A] pt-1 font-serif">
                  <span>Grand Total:</span>
                  <span>{formatCurrency(finalTotal, config.currencySymbol)}</span>
                </div>
              </div>

              {/* WhatsApp Direct Order Button */}
              <a
                href={whatsappCheckoutLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold py-3.5 px-4 rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-all transform hover:scale-[1.01] active:scale-98"
              >
                <WhatsAppIcon className="w-5 h-5 text-slate-900" />
                <span>Place Order on WhatsApp</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <p className="text-[10px] text-center text-slate-500 flex items-center justify-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                <span>Redirects to Atelier Concierge WhatsApp for instant sizing & payment</span>
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
