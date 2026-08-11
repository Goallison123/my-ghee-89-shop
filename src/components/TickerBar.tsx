import React from 'react';
import { StoreConfig } from '../types';
import { MapPin } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface TickerBarProps {
  config: StoreConfig;
  onOpenContact: () => void;
}

export const TickerBar: React.FC<TickerBarProps> = ({ config }) => {
  const whatsappUrl = `https://wa.me/${config.rawWhatsappNumber}?text=${encodeURIComponent('Hello! I have an inquiry regarding items at my ghee shop.')}`;

  return (
    <div className="bg-[#0F172A] text-stone-200 border-b border-slate-800 text-xs py-2 px-4 flex flex-col sm:flex-row items-center justify-between gap-2 overflow-hidden">
      <div className="flex items-center space-x-2 truncate w-full sm:w-auto">
        <span className="flex h-2 w-2 relative flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
        </span>
        <div className="whitespace-nowrap overflow-hidden text-stone-100 font-medium tracking-wide">
          {config.announcementText}
        </div>
      </div>

      <div className="flex items-center space-x-4 flex-shrink-0">
        <div className="hidden md:flex items-center space-x-1 text-stone-300">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>{config.locationText}</span>
        </div>

        <span className="hidden md:inline text-slate-700">|</span>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20bd5a] text-slate-900 px-3 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1.5 transition-all shadow-xs"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 text-slate-900" />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </div>
  );
};
