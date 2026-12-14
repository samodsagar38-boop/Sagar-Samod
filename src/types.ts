export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  isVerifiedSeller: boolean;
  avatar: string;
  province: string;
  district: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface ProvinceData {
  name: string;
  districts: string[];
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: 'New' | 'Like New' | 'Used';
  province: string;
  district: string;
  city: string;
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerWhatsapp: string;
  isFeatured: boolean;
  isDeal: boolean;
  dealDiscount?: string;
  status: string;
  views: number;
  createdAt: string;
}

export interface Message {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  senderId: string;
  text: string;
  offerAmount?: number | null;
  createdAt: string;
}

export interface Offer {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  buyerId: string;
  amount: number;
  paymentMethod: string;
  transactionId: string;
  status: string;
  createdAt: string;
}
