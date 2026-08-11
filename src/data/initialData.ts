import { StoreConfig } from '../types';
import { STOCKS_INVENTORY } from './stocks';

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  shopName: "MY⁸⁹ ghee shop",
  whatsappNumber: "+250 723 776 020",
  rawWhatsappNumber: "250723776020",
  currencySymbol: "$",
  announcementText: "It’s Never Just About What You Wear. It’s About the Reaction You Create.",
  locationText: "Rulindo, Rwanda",
  tagline: "Your destination for unforgettable looks — from elegant bridal gowns, bridesmaid dresses, suits and shoes to effortless everyday wear, workwear and the accessories that complete the look. Whatever the occasion, we help you dress for the reaction.",
  supportHours: "Mon - Sat: 9 AM - 9 PM • 24/7 WhatsApp Orders"
};

export const INITIAL_STORE_CONFIG = DEFAULT_STORE_CONFIG;
export const MASTER_PRODUCTS_CATALOG = STOCKS_INVENTORY;
export const INITIAL_PRODUCTS = STOCKS_INVENTORY;
