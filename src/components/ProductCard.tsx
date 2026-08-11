import React, { useState } from 'react';
import { Product, StoreConfig } from '../types';
import { formatCurrency, generateWhatsAppProductLink, generateQRCodeDataUrl } from '../utils/whatsapp';
import { QrCode, ShoppingBag, Star } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
  config: StoreConfig;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  config,
  onOpenDetail,
  onAddToCart
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'S');
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrUrl, setQrUrl] = useState<string>('');

  const waLink = generateWhatsAppProductLink(
    product,
    selectedSize,
    product.colors[0]?.name,
    1,
    config
  );

  const handleOpenQr = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = await generateQRCodeDataUrl(waLink);
    setQrUrl(url);
    setShowQrModal(true);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
      <div 
        onClick={() => onOpenDetail(product)}
        className="group cursor-pointer bg-stone-100/90 border border-stone-200 hover:border-slate-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
      >
        {/* Image Container */}
        <div className="relative aspect-3/4 w-full bg-stone-200 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.badge && (
              <span className="bg-[#0F172A] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md tracking-widest">
                {product.badge}
              </span>
            )}
            {discountPercent > 0 && (
              <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                SAVE {discountPercent}%
              </span>
            )}
          </div>

          {/* QR Code Quick Scan Trigger */}
          <button
            onClick={handleOpenQr}
            className="absolute top-3 right-3 bg-white/90 hover:bg-[#0F172A] hover:text-white text-slate-800 p-2 rounded-xl backdrop-blur-md border border-stone-200 transition-all shadow-md"
            title="Generate WhatsApp QR Code for this apparel piece"
          >
            <QrCode className="w-4 h-4" />
          </button>

          {/* Fabric Badge */}
          <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-200 text-[10px] text-slate-700 font-medium tracking-wide flex justify-between items-center shadow-xs">
            <span className="truncate max-w-[170px] text-slate-900 font-bold">{product.fabric}</span>
            <span className="text-slate-500 text-[9px] uppercase tracking-wider">{product.category}</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div>
            {/* Tagline */}
            <div className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider mb-1">
              <span className="truncate">{product.tagline}</span>
            </div>

            {/* Product Title */}
            <h3 className="text-base font-bold text-slate-900 group-hover:text-slate-950 transition-colors line-clamp-1 font-serif">
              {product.name}
            </h3>

            {/* Rating & Origin */}
            <div className="flex items-center justify-between mt-1 text-xs">
              <div className="flex items-center text-amber-600">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="font-bold ml-1 text-slate-800">{product.rating}</span>
                <span className="text-slate-500 text-[10px] ml-1">({product.reviewsCount})</span>
              </div>
              <span className="text-slate-500 text-[10px] truncate max-w-[130px]">
                {product.originCraft.split(',')[0]}
              </span>
            </div>

            {/* Sizes Pill Selector */}
            <div className="mt-3" onClick={(e) => e.stopPropagation()}>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                Select Size:
              </p>
              <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-md border transition-all ${
                      selectedSize === sz
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-slate-700 border-stone-300 hover:border-slate-800'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing & Actions */}
          <div className="pt-2 border-t border-stone-200 flex flex-col space-y-2.5">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline space-x-2">
                <span className="text-lg font-extrabold text-slate-900 font-serif">
                  {formatCurrency(product.price, config.currencySymbol)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatCurrency(product.originalPrice, config.currencySymbol)}
                  </span>
                )}
              </div>
              {/* Clean Stock Badge WITHOUT showing quantity count */}
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                In Stock
              </span>
            </div>

            {/* WhatsApp Direct Order & Cart Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
              
              {/* WhatsApp Order Direct Button */}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-xs transition-all active:scale-95"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-slate-900" />
                <span>WhatsApp</span>
              </a>

              {/* Add to Cart */}
              <button
                onClick={() => onAddToCart(product, selectedSize)}
                className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-sm transition-all active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                <span>Add Cart</span>
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* QR Code Scanner Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-3 right-3 text-slate-500 hover:text-slate-900 text-lg font-bold w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="inline-flex p-2 bg-stone-100 border border-stone-200 rounded-xl text-slate-800">
              <QrCode className="w-6 h-6" />
            </div>

            <h3 className="text-base font-bold text-slate-900 font-serif">
              Scan to Order via WhatsApp
            </h3>
            <p className="text-xs text-slate-600">
              Scan this QR code with your phone camera to open a direct WhatsApp chat for <strong className="text-slate-900">{product.name}</strong> (Size: {selectedSize}).
            </p>

            {qrUrl && (
              <div className="bg-white p-4 rounded-xl inline-block border-4 border-[#0F172A] shadow-xl">
                <img src={qrUrl} alt="WhatsApp Order QR Code" className="w-48 h-48 mx-auto" />
              </div>
            )}

            <div className="pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-slate-900" />
                <span>Open Direct Link in WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
