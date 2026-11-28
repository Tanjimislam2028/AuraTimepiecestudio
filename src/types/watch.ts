export type WatchCategory = 'all' | 'automatic' | 'chronograph' | 'minimalist' | 'luxury-leather' | 'quartz';

export interface Watch {
  id: string;
  title: string;
  category: 'automatic' | 'chronograph' | 'minimalist' | 'luxury-leather' | 'quartz';
  price: number;
  originalPrice?: number;
  image: string;
  caseDiameter: string; // e.g. "42mm"
  strapMaterial: string; // e.g. "316L Stainless Steel"
  glass: string; // e.g. "Sapphire Crystal"
  movement: string; // e.g. "Japanese VK63 Meca-Quartz" or "Miyota 9015 Automatic"
  waterResistance: string; // e.g. "10 ATM (100m)"
  warranty: string; // "2-Year International Warranty"
  stockStatus: 'In Stock' | 'Limited Edition' | 'Few Left' | 'Out of Stock';
  stockCount: number;
  rating: number;
  reviewCount: number;
  highlights?: string[];
  description: string;
  descriptionBn?: string;
  featured?: boolean;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  watchTitle: string;
  watchId: string;
  quantity: number;
  location: 'inside' | 'outside';
  deliveryArea?: string;
  courierName?: string;
  shippingFee: number;
  subtotal: number;
  discount: number;
  couponCode?: string;
  grandTotal: number;
  paymentMethod: string;
  orderDate: string;
  warrantySerial: string;
  status: 'Order Placed' | 'Verified' | 'Packed' | 'Out for Delivery' | 'Delivered';
  notes?: string;
  isFullReceipt?: boolean;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  watchModel: string;
  comment: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  chips?: string[];
  modelUsed?: string;
}
