import React from 'react';
import { MapPin, Eye, ShieldCheck, Heart } from 'lucide-react';
import { Product } from '../types';
import { translations } from '../utils/translations';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  lang: 'en' | 'ne';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, lang }) => {
  const t = translations[lang];

  // Format price in Nepali style (e.g. 1,35,000)
  const formatNepaliPrice = (price: number) => {
    return price.toLocaleString('en-IN');
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group transform hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-video sm:aspect-square bg-gray-100 overflow-hidden">
        <img 
          src={product.images[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600'} 
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        
        {/* Condition Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md ${
            product.condition === 'New' 
              ? 'bg-emerald-600 text-white' 
              : product.condition === 'Like New'
              ? 'bg-blue-600 text-white'
              : 'bg-amber-600 text-white'
          }`}>
            {product.condition}
          </span>
          {product.isDeal && (
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-red-500 text-white shadow-md">
              {product.dealDiscount || 'Hot Deal'}
            </span>
          )}
        </div>

        {/* Favorite Icon */}
        <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-md p-2 rounded-full text-gray-700 hover:text-red-500 transition shadow">
          <Heart className="w-4 h-4" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-emerald-600 font-black text-lg sm:text-xl">
            {t.priceNPR} Rs. {formatNepaliPrice(product.price)}
          </div>
          <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mt-1 group-hover:text-emerald-600 transition">
            {product.title}
          </h3>
        </div>

        <div className="space-y-2 pt-2 border-t border-gray-100">
          <div className="flex items-center text-xs text-gray-500 justify-between">
            <div className="flex items-center space-x-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{product.district}, {product.province}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span className="truncate max-w-[120px]">{product.sellerName}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{product.views}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
