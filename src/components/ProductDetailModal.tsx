import React, { useState } from 'react';
import { Product, StoreConfig } from '../types';
import { formatCurrency, generateWhatsAppProductLink, generateQRCodeDataUrl } from '../utils/whatsapp';
import { ShoppingBag, Star, QrCode, ArrowRight, Compass } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductDetailModalProps {
  product: Product | null;
  config: StoreConfig;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color?: string, quantity?: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  config,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'craft' | 'care' | 'specs'>('overview');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [showQr, setShowQr] = useState(false);

  const waLink = generateWhatsAppProductLink(product, selectedSize, selectedColor, quantity, config);

  const handleToggleQr = async () => {
    if (!showQr && !qrCodeUrl) {
      const url = await generateQRCodeDataUrl(waLink);
      setQrCodeUrl(url);
    }
    setShowQr(!showQr);
  };

  const totalPrice = product.price * quantity;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-stone-100 hover:bg-stone-200 text-slate-700 w-9 h-9 rounded-full flex items-center justify-center border border-stone-300 transition-all"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image & Badges */}
          <div className="relative bg-[#FAF9F6] p-6 flex flex-col justify-between min-h-[300px]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-64 md:h-full object-cover object-top rounded-2xl border border-stone-200 shadow-sm"
            />
            
            <div className="absolute top-8 left-8 flex flex-col space-y-1.5">
              <span className="bg-[#0F172A] text-white text-xs font-extrabold uppercase px-3 py-1 rounded-md shadow-lg tracking-widest">
                {product.badge || 'HANDCRAFTED'}
              </span>
              <span className="bg-white/90 text-slate-800 border border-stone-300 text-[10px] font-bold px-2.5 py-0.5 rounded-md backdrop-blur-md">
                {product.fabric}
              </span>
            </div>

            {/* Interactive Detail Tabs */}
            <div className="mt-4 flex rounded-xl bg-stone-100 p-1 border border-stone-200 text-xs font-semibold text-slate-600">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'overview' ? 'bg-[#0F172A] text-white font-bold' : 'hover:text-slate-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('craft')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'craft' ? 'bg-[#0F172A] text-white font-bold' : 'hover:text-slate-900'
                }`}
              >
                Craft & Origin
              </button>
              <button
                onClick={() => setActiveTab('care')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'care' ? 'bg-[#0F172A] text-white font-bold' : 'hover:text-slate-900'
                }`}
              >
                Care
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'specs' ? 'bg-[#0F172A] text-white font-bold' : 'hover:text-slate-900'
                }`}
              >
                Specs
              </button>
            </div>
          </div>

          {/* Right Column: Garment Specs & WhatsApp CTA */}
          <div className="p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
                <span>{product.tagline}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-serif">
                {product.name}
              </h2>

              <div className="flex items-center space-x-3 mt-2">
                <div className="flex items-center text-amber-600">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="text-sm font-bold ml-1 text-slate-800">{product.rating}</span>
                </div>
                <span className="text-slate-300 text-xs">|</span>
                <span className="text-slate-500 text-xs">{product.reviewsCount} verified reviews</span>
              </div>

              {/* Dynamic Content Tab */}
              <div className="mt-4">
                {activeTab === 'overview' && (
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {product.fullDescription}
                  </p>
                )}

                {activeTab === 'craft' && (
                  <div className="bg-[#F5F3EF] p-3.5 rounded-xl border border-stone-200 text-xs space-y-2">
                    <div className="flex items-center space-x-2 text-slate-900 font-bold">
                      <Compass className="w-4 h-4 text-amber-800" />
                      <span>Artisan Guild Traceability</span>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      Origin & Guild: <strong className="text-slate-900">{product.originCraft}</strong>
                    </p>
                    <p className="text-slate-600 text-[11px]">
                      Fabrication: <strong className="text-slate-900">{product.fabric}</strong>
                    </p>
                    <p className="text-slate-600 text-[11px]">
                      Handmade in limited seasonal batches supporting traditional weaver families.
                    </p>
                  </div>
                )}

                {activeTab === 'care' && (
                  <div className="bg-[#F5F3EF] p-3.5 rounded-xl border border-stone-200 text-xs space-y-2">
                    <div className="font-bold text-slate-900">
                      <span>Garment Preservation</span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {product.careInstructions}
                    </p>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="bg-[#F5F3EF] p-2 rounded-lg border border-stone-200">
                        <span className="text-[10px] text-slate-500 block uppercase font-mono">{spec.label}</span>
                        <span className="text-slate-800 font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Size Selector */}
              <div className="mt-4">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Select Size:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        selectedSize === sz
                          ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md font-extrabold'
                          : 'bg-stone-100 text-slate-700 border-stone-300 hover:border-slate-800'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="mt-3">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Select Color:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`flex items-center space-x-2 px-3 py-1 rounded-xl text-xs font-semibold transition-all border ${
                          selectedColor === c.name
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-stone-100 border-stone-300 text-slate-700'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-stone-300"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Picker */}
              <div className="mt-4 flex items-center justify-between bg-[#F5F3EF] p-3 rounded-xl border border-stone-200">
                <span className="text-xs font-bold text-slate-700 uppercase">Quantity:</span>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-300 text-slate-800 font-bold text-base flex items-center justify-center hover:bg-stone-100"
                  >
                    -
                  </button>
                  <span className="text-slate-900 font-bold text-sm w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-300 text-slate-800 font-bold text-base flex items-center justify-center hover:bg-stone-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Calculation */}
              <div className="mt-4 flex items-baseline justify-between pt-3 border-t border-stone-200">
                <span className="text-xs text-slate-500">Total Price:</span>
                <span className="text-2xl font-extrabold text-[#0F172A] font-serif">
                  {formatCurrency(totalPrice, config.currencySymbol)}
                </span>
              </div>
            </div>

            {/* QR Code Toggle Drawer */}
            {showQr && qrCodeUrl && (
              <div className="bg-white p-3 rounded-2xl text-center space-y-2 border-2 border-slate-800 shadow-xl">
                <p className="text-[11px] text-slate-900 font-bold">Scan to open prefilled WhatsApp order link</p>
                <img src={qrCodeUrl} alt="WhatsApp QR Code" className="w-36 h-36 mx-auto" />
              </div>
            )}

            {/* CTAs */}
            <div className="space-y-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold py-3.5 px-4 rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-all transform hover:scale-[1.01] active:scale-98"
              >
                <WhatsAppIcon className="w-5 h-5 text-slate-900" />
                <span>Open in WhatsApp</span>
                <ArrowRight className="w-4 h-4 ml-1 text-slate-900" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onAddToCart(product, selectedSize, selectedColor, quantity);
                    onClose();
                  }}
                  className="bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleToggleQr}
                  className="bg-stone-100 hover:bg-stone-200 text-slate-800 font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 border border-stone-300"
                >
                  <QrCode className="w-4 h-4 text-slate-800" />
                  <span>{showQr ? 'Hide QR' : 'Show QR Code'}</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
