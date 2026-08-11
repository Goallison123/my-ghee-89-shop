import React, { useState } from 'react';
import { StoreConfig } from '../types';
import { MapPin, Clock, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';

interface ContactPageProps {
  config: StoreConfig;
}

export const ContactPage: React.FC<ContactPageProps> = ({ config }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Wedding Clothes');
  const [message, setMessage] = useState('');

  const generateSubmitUrl = () => {
    const text = `Hello *${config.shopName || 'my ghee shop'}*! 👋

My Name: ${name || 'Valued Customer'}
Interested In: ${category}
Inquiry Message: ${message || 'I would like to consult on size and availability.'}

Please guide me.`;

    return `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div>
            <BrandLogo variant="full" className="h-16 sm:h-20 w-auto mx-auto" />
          </div>
          <div className="inline-flex items-center space-x-2 bg-stone-100 border border-stone-300 px-3.5 py-1 rounded-full text-xs text-slate-800 font-semibold shadow-xs">
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span className="uppercase tracking-widest font-mono text-[11px]">24/7 WHATSAPP SUPPORT</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-serif">
            WhatsApp Direct Support
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Have questions about wedding gowns, suits, bridesmaid dresses, everyday casuals, or accessories? Chat directly with us on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Info Card */}
          <div className="md:col-span-5 bg-[#F5F3EF] border border-stone-200 p-6 rounded-3xl space-y-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#0F172A] font-serif border-b border-stone-200 pb-3">
              Shop Information
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-stone-200/70 border border-stone-300 rounded-xl text-slate-900">
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Direct WhatsApp</h4>
                  <a href={generateSubmitUrl()} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline font-semibold mt-0.5 inline-block">
                    Click to open chat →
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-stone-200/70 border border-stone-300 rounded-xl text-slate-900">
                  <MapPin className="w-5 h-5 text-slate-800" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Store Location</h4>
                  <p className="text-slate-600 mt-0.5">{config.locationText}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-stone-200/70 border border-stone-300 rounded-xl text-slate-900">
                  <Clock className="w-5 h-5 text-slate-800" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Support Hours</h4>
                  <p className="text-slate-600 mt-0.5">{config.supportHours}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-stone-200 text-xs space-y-2 shadow-xs">
              <div className="flex items-center space-x-2 text-emerald-800 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Fast Response Guaranteed</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                We respond quickly to WhatsApp messages to assist with wedding fitting, measurements, and instant orders.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="md:col-span-7 bg-[#F5F3EF] border border-stone-200 p-6 rounded-3xl space-y-5 shadow-xs">
            <h3 className="text-lg font-bold text-[#0F172A] font-serif border-b border-stone-200 pb-3">
              Send Direct Inquiry to WhatsApp
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-white border border-stone-300 text-slate-800 rounded-xl p-3 focus:outline-none focus:border-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Product Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-stone-300 text-slate-800 rounded-xl p-3 focus:outline-none focus:border-slate-800"
                >
                  <option value="Wedding Clothes (Gowns, Dresses, Suits, Shoes)">Wedding Clothes (Gowns, Dresses, Suits, Shoes)</option>
                  <option value="Normal Clothes (Jeans, T-Shirts, Shirts, Workwear)">Normal Clothes (Jeans, T-Shirts, Shirts, Workwear)</option>
                  <option value="Accessories (Belts, Ties, Jewelry)">Accessories (Belts, Ties, Jewelry)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Your Note or Question</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about size options, colors, wedding package availability..."
                  className="w-full bg-white border border-stone-300 text-slate-800 rounded-xl p-3 focus:outline-none focus:border-slate-800"
                />
              </div>

              <a
                href={generateSubmitUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 font-extrabold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-lg transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-slate-900" />
                <span>Open & Send Inquiry on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
