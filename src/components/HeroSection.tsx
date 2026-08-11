import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, StoreConfig } from '../types';
import { generateWhatsAppProductLink } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';
import { 
  ArrowRight, 
  Info,
  ShieldCheck,
  Compass,
  X
} from 'lucide-react';

interface HeroSectionProps {
  products: Product[];
  config: StoreConfig;
  onExploreProducts: () => void;
  onOpenDetail: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  config,
  onExploreProducts,
  onOpenDetail
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSideDetails, setShowSideDetails] = useState<boolean>(false);

  // Safeguard if products is empty
  const activeProduct = products[currentIndex] || products[0];

  useEffect(() => {
    if (activeProduct && activeProduct.sizes.length > 0) {
      setSelectedSize(activeProduct.sizes[0]);
    }
  }, [currentIndex, activeProduct]);

  // Continuous auto-advance loop (cloth expands to fill screen, shrinks and recedes, and next cloth arrives)
  useEffect(() => {
    if (products.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [products.length]);

  if (!activeProduct) return null;

  // Generate WhatsApp Direct Link (NO COST included)
  const waLink = generateWhatsAppProductLink(
    activeProduct,
    selectedSize || activeProduct.sizes[0] || 'Standard',
    activeProduct.colors[0]?.name,
    1,
    config
  );

  return (
    <div className="relative w-full h-[calc(100vh-64px)] min-h-[580px] max-h-screen bg-[#FAF9F6] text-slate-900 overflow-hidden flex flex-col justify-between selection:bg-amber-200">
      
      {/* Subtle Warm Atmospheric Studio Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vh] bg-radial from-amber-100/40 via-stone-100/30 to-transparent rounded-full blur-3xl opacity-70" />
        <div className="absolute top-10 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-stone-300/20 rounded-full blur-3xl" />
      </div>

      {/* Top Overlay Header Bar */}
      <div className="relative z-30 px-4 sm:px-8 pt-4 flex items-center justify-between">
        
        {/* Left Eyebrow Badge */}
        <div className="flex items-center space-x-2 bg-white/90 border border-stone-200 px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-xs">
          <BrandLogo className="h-5 sm:h-6 w-auto" />
          <span className="text-[10px] sm:text-[11px] font-extrabold text-slate-800 uppercase tracking-wider font-mono">
            • WHATSAPP DIRECT
          </span>
        </div>

        {/* Floating Controls: Info Toggle & Full Catalog */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowSideDetails(!showSideDetails)}
            className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border backdrop-blur-md transition-all flex items-center space-x-1.5 shadow-xs ${
              showSideDetails
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-white/90 hover:bg-stone-100 text-slate-800 border-stone-300'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>{showSideDetails ? 'Hide Info' : 'Garment Info'}</span>
          </button>

          <button
            onClick={onExploreProducts}
            className="bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
          >
            <span>Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Main Center Stage: 3D Expanding & Receding Clothing Visualizer */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        
        <div className="relative w-full h-full max-w-7xl flex items-center justify-center">
          
          {/* Animated Garment Canvas (Pushed slightly left when details panel is active so both remain 100% visible) */}
          <motion.div
            animate={{
              x: showSideDetails ? -140 : 0
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 25 }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{
                  scale: 0.3,
                  opacity: 0,
                  z: -400,
                  y: 50,
                  filter: 'blur(16px)'
                }}
                animate={{
                  scale: 1.18,
                  opacity: 1,
                  z: 0,
                  y: 0,
                  filter: 'blur(0px)'
                }}
                exit={{
                  scale: 0.2,
                  opacity: 0,
                  z: -600,
                  y: -50,
                  filter: 'blur(20px)'
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="relative w-full h-full flex items-center justify-center pointer-events-none"
              >
                {/* Isolated Cloth without background, filling screen */}
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[82vh] w-auto max-w-[90vw] object-contain mx-auto mix-blend-multiply drop-shadow-[0_30px_45px_rgba(0,0,0,0.25)] select-none pointer-events-auto cursor-pointer"
                  onClick={() => setShowSideDetails(!showSideDetails)}
                  title="Click to toggle garment information overlay"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Minimal Floating Name Label on Garment (Non-blocking) */}
          {!showSideDetails && (
            <motion.div
              key={`label-${activeProduct.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/85 backdrop-blur-md border border-stone-200 px-5 py-2 rounded-2xl shadow-xl flex items-center space-x-3 pointer-events-auto z-20"
            >
              <div>
                <span className="text-[10px] font-extrabold uppercase text-amber-800 tracking-wider block">
                  {activeProduct.fabric}
                </span>
                <h3 className="text-sm font-bold text-slate-900 font-serif leading-tight">
                  {activeProduct.name}
                </h3>
              </div>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 p-2 rounded-xl font-bold shadow-xs transition-transform active:scale-90 ml-2"
                title="Inquire via WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-slate-900" />
              </a>
            </motion.div>
          )}

          {/* Side Overlay Panel for Cloth Details (No Price/Cost included) */}
          <AnimatePresence>
            {showSideDetails && (
              <motion.div
                initial={{ opacity: 0, x: 120 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 120 }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-full max-w-sm bg-white/95 backdrop-blur-xl border border-stone-200 rounded-3xl p-6 shadow-2xl space-y-4 text-slate-900"
              >
                {/* Panel Header */}
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="bg-[#0F172A] text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md tracking-wider">
                      {activeProduct.badge || 'HANDCRAFTED'}
                    </span>
                    <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                      {activeProduct.fabric}
                    </span>
                  </div>

                  <button
                    onClick={() => setShowSideDetails(false)}
                    className="text-slate-400 hover:text-slate-900 p-1 rounded-full hover:bg-stone-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Garment Title & Tagline */}
                <div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] font-serif">
                    {activeProduct.name}
                  </h3>
                  <p className="text-xs text-amber-900 font-semibold italic mt-1">
                    "{activeProduct.tagline}"
                  </p>
                </div>

                {/* Craft Origin */}
                <div className="bg-[#F5F3EF] p-3 rounded-2xl border border-stone-200 text-xs space-y-1.5">
                  <div className="flex items-center space-x-1.5 font-bold text-slate-900">
                    <Compass className="w-3.5 h-3.5 text-amber-800" />
                    <span>Artisan Guild Heritage</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Guild Origin: <strong className="text-slate-900">{activeProduct.originCraft}</strong>
                  </p>
                  <p className="text-slate-600 text-[11px]">
                    Care: {activeProduct.careInstructions}
                  </p>
                </div>

                {/* Size Selection */}
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider block mb-1.5">
                    Select Size:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                          selectedSize === sz
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-stone-100 text-slate-700 border-stone-300 hover:border-slate-800'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Organic Guarantee */}
                <div className="flex items-center space-x-2 text-[11px] text-emerald-800 font-semibold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>100% Botanical Dyes & Organic Weave</span>
                </div>

                {/* Direct WhatsApp Action (NO COST) */}
                <div className="pt-2 space-y-2">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold py-3 px-4 rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-all"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-slate-900" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => onOpenDetail(activeProduct)}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold py-2 rounded-xl text-xs border border-stone-300"
                  >
                    View Full Specifications
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
};
