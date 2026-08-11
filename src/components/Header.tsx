import React, { useState } from 'react';
import { ApparelCategory, StoreConfig, ViewTab } from '../types';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  config: StoreConfig;
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  selectedCategory: ApparelCategory;
  onSelectCategory: (cat: ApparelCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  currentTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ONLY Home, Products, and WhatsApp Order
  const navLinks: { id: ViewTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'WhatsApp Order' }
  ];

  const handleNavClick = (tab: ViewTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const whatsappDirectUrl = `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent('Hello! I would like to inquire about products at my ghee shop.')}`;

  return (
    <header className="sticky top-0 z-40 w-full">
  <div className="w-full bg-white/95 backdrop-blur-md border-b border-stone-200/90 text-slate-900 shadow-sm px-3.5 sm:px-5 py-2 sm:py-2.5 transition-all">
    <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
      
      {/* Brand Logo */}
      <div
        className="flex items-center cursor-pointer pl-1 active:scale-95 transition-transform"
        onClick={() => handleNavClick('home')}
      >
        <BrandLogo className="h-8 sm:h-10 w-auto" />
      </div>

          {/* Nav Links (Desktop) */}
<nav className="hidden md:flex items-center gap-8">
  {navLinks.map((link) => {
    const isActive = currentTab === link.id;

    return (
      <button
        key={link.id}
        onClick={() => handleNavClick(link.id)}
        className={`relative py-2 text-[13px] font-semibold tracking-wide transition-colors ${
          isActive
            ? 'text-[#0F172A]'
            : 'text-slate-500 hover:text-[#0F172A]'
        }`}
      >
        {link.label}

        {/* Active indicator */}
        <span
          className={`absolute left-1/2 -bottom-1 h-0.5 -translate-x-1/2 rounded-full bg-[#0F172A] transition-all duration-200 ${
            isActive ? 'w-4' : 'w-0'
          }`}
        />
      </button>
    );
  })}
</nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 pr-1">
            
            {/* Compact Search Bar */}
            <div className="relative hidden xl:block w-36">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (currentTab !== 'products') onSelectTab('products');
                }}
                placeholder="Search items..."
                className="w-full bg-stone-100 border border-stone-200 text-slate-800 text-[11px] rounded-full pl-7 pr-2.5 py-1 focus:outline-none focus:border-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* Direct WhatsApp CTA Button */}
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all shadow-xs"
              title="Open WhatsApp Direct Chat"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-slate-900" />
              <span className="hidden lg:inline text-[11px]">WhatsApp Order</span>
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative bg-stone-100 hover:bg-stone-200 border border-stone-200 text-slate-800 p-2 rounded-full transition-all flex items-center justify-center min-w-[36px] min-h-[36px]"
              aria-label="View Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 text-slate-900" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden bg-stone-100 border border-stone-200 text-slate-800 p-2 rounded-full min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 pt-2.5 border-t border-stone-200/80 flex flex-col space-y-1.5 pb-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  currentTab === link.id
                    ? 'bg-[#0F172A] text-white font-bold'
                    : 'text-slate-700 hover:bg-stone-100'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-1">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-[#25D366] text-slate-900 font-extrabold py-2 rounded-full text-xs shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-slate-900" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
