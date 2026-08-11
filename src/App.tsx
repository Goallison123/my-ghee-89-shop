import React, { useState, useEffect } from 'react';
import { ApparelCategory, CartItem, Product, StoreConfig, ViewTab } from './types';
import { INITIAL_STORE_CONFIG, INITIAL_PRODUCTS } from './data/initialData';

import { TickerBar } from './components/TickerBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsPage } from './components/ProductsPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OurStorySection } from './components/OurStorySection';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { SuppliersModal } from './components/SuppliersModal';

import { Sparkles } from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<StoreConfig>(INITIAL_STORE_CONFIG);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ghee_store_products_v1');
    if (!saved) return INITIAL_PRODUCTS;
    try {
      const parsed = JSON.parse(saved) as Product[];
      // Ensure images stay valid by falling back to the original imported asset URLs
      return parsed.map((p) => {
        const original = INITIAL_PRODUCTS.find((op) => op.id === p.id);
        return { ...p, image: original?.image ?? p.image } as Product;
      });
    } catch (err) {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<ApparelCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSuppliersOpen, setIsSuppliersOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('ghee_store_config_v1', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('ghee_store_products_v1', JSON.stringify(products));
  }, [products]);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Helpers
  const handleAddToCart = (product: Product, selectedSize: string, selectedColor?: string, quantity: number = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      }
      return [...prev, { product, selectedSize, selectedColor, quantity }];
    });
    showToast(`Added ${product.name} (${selectedSize}) to Bag!`);
  };

  const handleUpdateCartQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const newQty = next[index].quantity + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index].quantity = newQty;
      }
      return next;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-slate-900 px-4 py-3 rounded-2xl font-bold text-xs shadow-2xl border border-white/20 flex items-center space-x-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-slate-900" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <TickerBar
        config={config}
        onOpenContact={() => setCurrentTab('contact')}
      />

      {/* E-Commerce Header with Navigation Links */}
      <Header
        config={config}
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* RENDER VIEW BASED ON ACTIVE TAB */}
      {currentTab === 'home' && (
        <main className="flex-1 overflow-hidden">
          <HeroSection
            products={products}
            config={config}
            onExploreProducts={() => setCurrentTab('products')}
            onOpenDetail={setSelectedProductDetail}
          />
        </main>
      )}

      {currentTab === 'products' && (
        <main className="flex-1">
          <ProductsPage
            products={products}
            config={config}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenDetail={setSelectedProductDetail}
            onAddToCart={handleAddToCart}
          />
        </main>
      )}

      {currentTab === 'story' && (
        <main className="flex-1">
          <OurStorySection
            config={config}
            onExploreProducts={() => setCurrentTab('products')}
          />
        </main>
      )}

      {currentTab === 'contact' && (
        <main className="flex-1">
          <ContactPage config={config} />
        </main>
      )}

      {/* Global Footer (Rendered across all views) */}
      <Footer
        config={config}
        onSelectTab={setCurrentTab}
        onOpenSuppliers={() => setIsSuppliersOpen(true)}
      />

      {/* Product Details Modal */}
      <ProductDetailModal
        product={selectedProductDetail}
        config={config}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Suppliers & Guilds Modal */}
      <SuppliersModal
        isOpen={isSuppliersOpen}
        onClose={() => setIsSuppliersOpen(false)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        config={config}
      />

    </div>
  );
}
