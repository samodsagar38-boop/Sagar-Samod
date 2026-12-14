import React, { useState } from 'react';
import { X, MapPin, Phone, MessageSquare, ShieldCheck, CheckCircle2, Tag, Calendar, Eye, Send, CreditCard } from 'lucide-react';
import { Product, User } from '../types';
import { translations } from '../utils/translations';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  currentUser: User | null;
  onStartChat: (product: Product) => void;
  onOpenPayment: (product: Product) => void;
  lang: 'en' | 'ne';
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  currentUser,
  onStartChat,
  onOpenPayment,
  lang
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [offerInput, setOfferInput] = useState('');
  const [offerSent, setOfferSent] = useState(false);
  const t = translations[lang];

  const formatNepaliPrice = (price: number) => {
    return price.toLocaleString('en-IN');
  };

  const handleSendOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please login to make an offer.');
      return;
    }
    if (!offerInput) return;

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          buyerId: currentUser.id,
          sellerId: product.sellerId,
          senderId: currentUser.id,
          text: `Hello, I am interested in your item. I would like to make an offer of Rs. ${offerInput}`,
          offerAmount: Number(offerInput)
        })
      });
      if (res.ok) {
        setOfferSent(true);
        setTimeout(() => setOfferSent(false), 4000);
        setOfferInput('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white text-gray-700 p-2.5 rounded-full shadow-lg transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
              <img 
                src={product.images[activeImageIndex] || product.images[0]} 
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition ${activeImageIndex === idx ? 'border-emerald-600 scale-105' : 'border-transparent opacity-70'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                  {product.category.toUpperCase()}
                </span>
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                  {product.condition}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-blue-900 leading-tight">
                {product.title}
              </h2>

              <div className="text-2xl sm:text-3xl font-black text-emerald-600">
                {t.priceNPR} Rs. {formatNepaliPrice(product.price)}
              </div>

              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{product.city}, {product.district}, {product.province}</span>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 text-sm text-gray-700 leading-relaxed border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-1">Description</h4>
                <p className="whitespace-pre-line">{product.description}</p>
              </div>

              {/* Seller Information */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-black text-lg shadow">
                    {product.sellerName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-1" title="Verified Seller">
                      <span className="font-bold text-gray-900">{product.sellerName}</span>
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-xs text-gray-500">Trusted Nepal ReMarket Seller</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <a 
                    href={`tel:${product.sellerPhone}`}
                    className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow transition"
                    title="Call Seller"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a 
                    href={`https://wa.me/${product.sellerWhatsapp.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(product.sellerName)},%20I%20am%20interested%20in%20your%20listing:%20${encodeURIComponent(product.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow transition"
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons & Offers */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              
              {/* Make an Offer Form */}
              <form onSubmit={handleSendOffer} className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-2.5 text-xs font-bold text-gray-400">Rs.</span>
                  <input 
                    type="number"
                    placeholder="Enter your offer amount"
                    value={offerInput}
                    onChange={(e) => setOfferInput(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-3 text-sm focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1 shrink-0 transition shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Offer</span>
                </button>
              </form>

              {offerSent && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-2 rounded-lg flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Offer sent successfully to seller!</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    onClose();
                    onStartChat(product);
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center space-x-2 transition"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Live Chat</span>
                </button>

                <button 
                  onClick={() => {
                    onClose();
                    onOpenPayment(product);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center space-x-2 shadow-md shadow-emerald-600/30 transition"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Buy Now (eSewa/Khalti)</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
