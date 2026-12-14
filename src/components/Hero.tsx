import React from 'react';
import { ShieldCheck, Zap, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { translations } from '../utils/translations';

interface HeroProps {
  lang: 'en' | 'ne';
  onOpenSell: () => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenSell, selectedCategory, setSelectedCategory }) => {
  const t = translations[lang];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-emerald-950 text-white py-16 px-4 sm:px-6 lg:px-8 mb-8">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Nepal's #1 Secure Second-Hand & New Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Buy Smart, <span className="text-emerald-400">Sell Easy</span> Across Nepal!
          </h1>

          <p className="text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Discover verified mobiles, laptops, vehicles, and home appliances in Kathmandu, Pokhara, Lalitpur, Biratnagar, and all 7 provinces. Trade safely with eSewa, Khalti, and verified local sellers.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={onOpenSell}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center space-x-2 transform hover:-translate-y-0.5"
            >
              <span>Post Free Listing Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('marketplace-feed');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-xl border border-white/20 transition"
            >
              Browse Products
            </button>
          </div>

          {/* Feature Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs text-gray-300 font-medium">Verified Sellers</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-400 shrink-0" />
              <span className="text-xs text-gray-300 font-medium">Instant Chat & Offers</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-400 shrink-0" />
              <span className="text-xs text-gray-300 font-medium">All 7 Provinces</span>
            </div>
          </div>
        </div>

        {/* Hero Banner Image Card */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">🔥 Trending Deal</span>
                <span className="text-xs text-gray-300">Kathmandu</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=600" 
                alt="Featured Item" 
                className="w-full h-56 object-cover rounded-2xl shadow-md"
              />
              <div className="space-y-1">
                <h3 className="font-bold text-white text-lg truncate">iPhone 14 Pro Max 256GB</h3>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-black text-xl">Rs. 1,35,000</span>
                  <span className="text-xs text-gray-300 bg-black/30 px-2.5 py-1 rounded-lg">Like New</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
