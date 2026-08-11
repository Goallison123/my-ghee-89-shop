import QRCode from 'qrcode';
import { CartItem, Product, StoreConfig } from '../types';

export function formatCurrency(amount: number, symbol: string = '$'): string {
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function generateWhatsAppProductLink(
  product: Product,
  selectedSize: string,
  selectedColor?: string,
  quantity: number = 1,
  config?: StoreConfig
): string {
  const number = config?.rawWhatsappNumber || '250723776020';
  const price = product.price * quantity;
  const currency = config?.currencySymbol || '$';
  const colorText = selectedColor ? ` | Color: ${selectedColor}` : '';

  const text = `Hello *${config?.shopName || 'MY⁸⁹ ghee shop'}*! 👋

I am interested in ordering this item:

✨ *Item:* ${product.name}
📏 *Size:* ${selectedSize}${colorText}
🧵 *Fabric:* ${product.fabric}
💰 *Price:* ${formatCurrency(price, currency)}
🏛️ *Category:* ${product.category}

Could you please confirm current stock availability and available quantity for this item? Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function generateWhatsAppCartLink(
  items: CartItem[],
  totalPrice: number,
  config?: StoreConfig,
  note?: string
): string {
  const number = config?.rawWhatsappNumber || '250723776020';
  const currency = config?.currencySymbol || '$';

  let itemsListText = '';
  items.forEach((item, index) => {
    const sizeStr = item.selectedSize ? ` [Size: ${item.selectedSize}]` : '';
    const colorStr = item.selectedColor ? ` [Color: ${item.selectedColor}]` : '';
    const itemTotal = item.product.price * item.quantity;
    itemsListText += `${index + 1}. *${item.product.name}*${sizeStr}${colorStr} x${item.quantity} = ${formatCurrency(itemTotal, currency)}\n`;
  });

  const noteText = note ? `\n📝 *Note / Custom Request:* ${note}` : '';

  const text = `Hello *${config?.shopName || 'MY⁸⁹ ghee shop'}*! 👋

I would like to place an order for the following items:

--- ORDER SUMMARY ---
${itemsListText}
💵 *Grand Total:* ${formatCurrency(totalPrice, currency)}${noteText}

📍 Could you please confirm current stock availability and quantity for these items, and share payment details? Thank you!`;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export async function generateQRCodeDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      width: 280,
      margin: 1,
      color: {
        dark: '#0A0A0A',
        light: '#FFFFFF'
      }
    });
  } catch (err) {
    console.error('Error generating QR Code:', err);
    return '';
  }
}
