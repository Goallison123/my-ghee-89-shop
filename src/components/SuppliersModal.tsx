import React from 'react';
import { X, ShieldCheck, Truck, Factory, Sparkles } from 'lucide-react';

interface SuppliersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuppliersModal: React.FC<SuppliersModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const suppliers = [
    {
      category: 'Wedding Clothes Suppliers',
      name: 'Artisan Bridal Silk & Lace Mills',
      location: 'Milan & Kyoto Guilds',
      description: 'Provides hand-detailed French lace, bridal satin, and mulberry silk chiffon used in our bridal gowns and bridesmaid dresses.',
      standards: 'OEKO-TEX Certified Silk • Zero Harsh Dyes'
    },
    {
      category: 'Tailored Suits & Shoes',
      name: 'Master Tailors & Shoemakers',
      location: 'Florence & Local Craftsmen',
      description: 'Finely spun merino wool for wedding tuxedos and full-grain calfskin leather for handcrafted oxford shoes.',
      standards: 'Custom Fit Measurements • Hand-Stitched Leather'
    },
    {
      category: 'Normal Clothes Suppliers',
      name: 'Organic Cotton & Denim Weavers',
      location: 'Sustainable Textile Partners',
      description: 'Supplies 100% organic ring-spun cotton for t-shirts, pre-washed linen for casual shirts, and durable stretch denim for jeans.',
      standards: '100% GOTS Certified Organic Cotton'
    },
    {
      category: 'Accessories Crafters',
      name: 'Leather & Jewelry Ateliers',
      location: 'Handcraft Studios',
      description: 'Crafts solid full-grain leather belts, 100% woven silk ties, and 18K gold-plated stainless steel jewelry with natural freshwater pearls.',
      standards: 'Anti-Tarnish PVD Plating • Solid Brass Hardware'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FAF9F6] border border-stone-300 w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 text-slate-900 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-stone-200/80 hover:bg-stone-300 rounded-full text-slate-800 transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="space-y-2 border-b border-stone-200 pb-4 pr-8">
          <div className="inline-flex items-center space-x-2 bg-stone-100 border border-stone-300 px-3 py-1 rounded-full text-[11px] font-bold text-slate-800 uppercase tracking-widest font-mono">
            <Factory className="w-3.5 h-3.5 text-amber-700" />
            <span>ETHICAL SUPPLY CHAIN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-serif">
            Our Trusted Suppliers & Guilds
          </h2>
          <p className="text-xs text-slate-600">
            Learn about the ethical mills, master tailors, and artisans supplying fabrics and materials for <strong>my ghee shop</strong>.
          </p>
        </div>

        {/* Suppliers List */}
        <div className="space-y-4">
          {suppliers.map((item, idx) => (
            <div key={idx} className="bg-[#F5F3EF] border border-stone-200 p-4 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider bg-amber-100/80 px-2.5 py-0.5 rounded-md">
                  {item.category}
                </span>
                <span className="text-[11px] font-mono text-slate-500">{item.location}</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-emerald-800 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{item.standards}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Designer Credit Note */}
        <div className="bg-[#0F172A] text-white p-4 rounded-2xl flex items-center justify-between text-xs">
          <div>
            <p className="font-bold">E-Commerce Platform & Digital System</p>
            <p className="text-slate-400 text-[11px]">Architected and Built by Sybella Systems</p>
          </div>
          <button
            onClick={onClose}
            className="bg-stone-200 text-slate-900 font-bold px-4 py-2 rounded-xl text-xs hover:bg-white"
          >
            Got it
          </button>
        </div>

      </div>
    </div>
  );
};
