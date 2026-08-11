import React from 'react';
import { StoreConfig } from '../types';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import storyImg from '../assets/images/gown-hero.jpg';

interface OurStorySectionProps {
  config: StoreConfig;
  onExploreProducts: () => void;
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ config, onExploreProducts }) => {
  const whatsappUrl = `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent('Hello! I would like to learn more about my ghee shop.')}`;

  return (
    <section className="bg-[#FAF9F6] py-16 px-4 sm:px-6 lg:px-8 text-slate-900 border-b border-stone-200">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Main Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-stone-100 border border-stone-300 px-3.5 py-1.5 rounded-full text-xs text-slate-800 font-semibold shadow-xs">
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="uppercase tracking-widest font-mono text-[11px]">ABOUT MY GHEE SHOP</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-sans leading-tight">
              Quality Apparel & Accessories for Every Occasion
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              Your destination for unforgettable looks — from elegant bridal gowns, bridesmaid dresses, suits and shoes to effortless everyday wear, workwear and the accessories that complete the look. Whatever the occasion, we help you dress for the reaction.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3 bg-[#F5F3EF] p-3.5 rounded-2xl border border-stone-200">
                <Sparkles className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Wedding Clothes</h4>
                  <p className="text-xs text-slate-600">Bridal gowns, bridesmaid dresses, tailored wedding suits, and formal wedding shoes.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-[#F5F3EF] p-3.5 rounded-2xl border border-stone-200">
                <HeartHandshake className="w-5 h-5 text-slate-900 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Normal Clothes & Accessories</h4>
                  <p className="text-xs text-slate-600">Jeans, t-shirts, casual shirts, office workwear, leather belts, ties, and simple jewelry.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center space-x-4">
              <button
                onClick={onExploreProducts}
                className="bg-[#0F172A] text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow-md hover:bg-[#1E293B]"
              >
                Explore Collection
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-slate-900 px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center space-x-1.5 hover:bg-[#20bd5a] shadow-sm transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-slate-900" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>

          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-stone-300 shadow-xl bg-stone-100">
              <img
                src={storyImg}
                alt="my ghee shop Collection"
                referrerPolicy="no-referrer"
                className="w-full h-[480px] object-cover object-center"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
