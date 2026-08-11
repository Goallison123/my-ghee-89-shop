import React, { useState, useMemo } from 'react';
import { ApparelCategory, Product, StoreConfig } from '../types';
import { ProductCard } from './ProductCard';
import { Search, Filter } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductsPageProps {
  products: Product[];
  config: StoreConfig;
  selectedCategory: ApparelCategory;
  onSelectCategory: (cat: ApparelCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  config,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenDetail,
  onAddToCart
}) => {
  const [priceFilter, setPriceFilter] = useState<'all' | 'under100' | '100to300' | 'over300'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'priceLow' | 'priceHigh' | 'rating'>('featured');

  const categories: { id: ApparelCategory; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'wedding', label: 'Wedding Clothes' },
    { id: 'normal', label: 'Normal Clothes' },
    { id: 'accessories', label: 'Accessories' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesDesc = p.shortDesc.toLowerCase().includes(query);
        const matchesFabric = p.fabric.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesFabric) return false;
      }
      // Price filter
      if (priceFilter === 'under100' && p.price >= 100) return false;
      if (priceFilter === '100to300' && (p.price < 100 || p.price > 300)) return false;
      if (priceFilter === 'over300' && p.price <= 300) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'priceLow') return a.price - b.price;
      if (sortBy === 'priceHigh') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [products, selectedCategory, searchQuery, priceFilter, sortBy]);

  const whatsappDirectUrl = `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent('Hello! I am inquiring about product availability at my ghee shop.')}`;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-slate-800 text-xs font-bold uppercase tracking-widest mb-1">
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>MY GHEE SHOP CATALOG</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-serif">
              Wedding Clothes, Normal Clothes & Accessories
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              Select bridal gowns, suits, dresses, jeans, t-shirts, belts, ties, and simple jewelry. Order directly on WhatsApp with 1-click.
            </p>
          </div>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow-sm transition-all"
          >
            <WhatsAppIcon className="w-4 h-4 text-slate-900" />
            <span>Order via WhatsApp Direct</span>
          </a>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="bg-[#F5F3EF] border border-stone-200 p-4 rounded-2xl space-y-4 shadow-xs">
          
          {/* Top Controls Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search gown, suit, jeans, t-shirt, belt, tie..."
                className="w-full bg-white border border-stone-300 text-slate-800 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* Price Filter */}
            <div className="md:col-span-4 flex items-center space-x-2">
              <span className="text-xs text-slate-600 font-semibold whitespace-nowrap">Price:</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as any)}
                className="w-full bg-white border border-stone-300 text-slate-800 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-800"
              >
                <option value="all">All Prices</option>
                <option value="under100">Under $100</option>
                <option value="100to300">$100 - $300</option>
                <option value="over300">Over $300</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div className="md:col-span-3 flex items-center space-x-2">
              <span className="text-xs text-slate-600 font-semibold whitespace-nowrap">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-white border border-stone-300 text-slate-800 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-slate-800"
              >
                <option value="featured">Featured First</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pt-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider whitespace-nowrap transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-[#0F172A] text-white border-[#0F172A] font-bold shadow-sm'
                    : 'bg-white text-slate-700 border-stone-300 hover:border-slate-800 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Product Count Header */}
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span>Showing <strong className="text-slate-900">{filteredProducts.length}</strong> items</span>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="text-amber-800 underline hover:text-slate-900"
            >
              Clear Category Filter
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#F5F3EF] border border-stone-200 rounded-2xl p-12 text-center space-y-3">
            <Filter className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 font-serif">No items match your filter</h3>
            <p className="text-xs text-slate-600">Try broadening your search query or selecting a different category.</p>
            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
                setPriceFilter('all');
              }}
              className="bg-[#0F172A] text-white font-bold px-4 py-2 rounded-xl text-xs inline-block mt-2"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                config={config}
                onOpenDetail={onOpenDetail}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
