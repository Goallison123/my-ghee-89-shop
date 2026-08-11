import React from 'react';
import { StoreConfig, ViewTab } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Building2, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  config: StoreConfig;
  onSelectTab: (tab: ViewTab) => void;
  onOpenSuppliers: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onSelectTab, onOpenSuppliers }) => {
  const whatsappUrl = `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent('Hello! I am inquiring about items at my ghee shop.')}`;

  return (
    <footer className="bg-[#0B1120] border-t border-slate-800 text-slate-300 text-xs pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-3">
            <div className="cursor-pointer" onClick={() => onSelectTab('home')}>
              <BrandLogo className="h-10 sm:h-12 w-auto" />
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Your destination for unforgettable looks — from elegant bridal gowns, bridesmaid dresses, suits and shoes to effortless everyday wear, workwear and the accessories that complete the look. Whatever the occasion, we help you dress for the reaction.
            </p>
            <div className="pt-2 flex items-center space-x-2 text-[11px] text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Instant Order Service</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider font-sans text-xs">Navigation</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onSelectTab('home')} className="hover:text-white transition-colors text-left">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('products')} className="hover:text-white transition-colors text-left">
                  Products Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('story')} className="hover:text-white transition-colors text-left">
                  About the Shop
                </button>
              </li>
              <li>
                <button onClick={onOpenSuppliers} className="hover:text-amber-400 text-amber-300 font-medium transition-colors text-left flex items-center space-x-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Our Suppliers & Guilds</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('contact')} className="hover:text-white transition-colors text-left">
                  WhatsApp Support
                </button>
              </li>
            </ul>
          </div>

          {/* Shop Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider font-sans text-xs">Categories</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onSelectTab('products')} className="hover:text-white transition-colors">
                  Wedding Clothes
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('products')} className="hover:text-white transition-colors">
                  Normal Clothes
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('products')} className="hover:text-white transition-colors">
                  Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold uppercase tracking-wider font-sans text-xs">WhatsApp Support</h4>
            <p className="text-slate-400 text-xs">
              Instant size assistance, wedding fitting consultations, and order updates.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-[#25D366] text-slate-900 font-extrabold px-4 py-2.5 rounded-xl shadow-lg hover:bg-[#20bd5a] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-slate-900" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Website Designer & Builder Credit Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          
          <div className="text-center sm:text-left">
            <p>© {new Date().getFullYear()} <strong className="text-slate-200">{config.shopName || "my ghee shop"}</strong>. All rights reserved.</p>
          </div>

          {/* Designer Credit (NO ICON as requested) */}
          <div className="bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-2xl flex items-center shadow-inner">
            <div className="text-[11px]">
              <span className="text-slate-400">Website Designer & Builder: </span>
              <a
                href="https://sybellasystems.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 font-extrabold hover:underline hover:text-amber-200 ml-1"
              >
                Sybella Systems
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};
