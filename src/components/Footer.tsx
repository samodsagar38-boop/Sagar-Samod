import React from 'react';
import { translations } from '../utils/translations';

interface FooterProps {
  lang: 'en' | 'ne';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="bg-blue-950 text-white pt-16 pb-12 mt-20 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-gradient-to-tr from-emerald-600 via-teal-600 to-blue-900 text-white rounded-xl flex flex-col items-center justify-center font-black shadow-lg border border-emerald-400/45 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
              <span className="text-xs tracking-tighter leading-none relative z-10 font-extrabold">NR</span>
              <span className="text-[7px] text-emerald-200 font-bold uppercase tracking-widest relative z-10">NEPAL</span>
            </div>
            <span className="text-2xl font-black tracking-tight">{t.appName}</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{t.footerText}</p>
        </div>

        <div>
          <h4 className="font-bold text-white text-base mb-4">Popular Categories</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><span className="hover:text-white cursor-pointer">Mobile Phones & Tablets</span></li>
            <li><span className="hover:text-white cursor-pointer">Laptops & Computers</span></li>
            <li><span className="hover:text-white cursor-pointer">Motorcycles & Scooters</span></li>
            <li><span className="hover:text-white cursor-pointer">Cars & Vehicles</span></li>
            <li><span className="hover:text-white cursor-pointer">Home Appliances</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-base mb-4">Provinces of Nepal</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><span className="hover:text-white cursor-pointer">Bagmati Province (Kathmandu / Lalitpur)</span></li>
            <li><span className="hover:text-white cursor-pointer">Gandaki Province (Pokhara)</span></li>
            <li><span className="hover:text-white cursor-pointer">Lumbini Province (Butwal / Bhairahawa)</span></li>
            <li><span className="hover:text-white cursor-pointer">Koshi Province (Biratnagar / Jhapa)</span></li>
            <li><span className="hover:text-white cursor-pointer">Madhesh Province (Janakpur / Birgunj)</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-base mb-4">Nepal Payment Partners</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><span className="text-emerald-400 font-bold">eSewa Digital Wallet</span></li>
            <li><span className="text-purple-400 font-bold">Khalti Digital Wallet</span></li>
            <li><span className="text-blue-400 font-bold">IME Pay</span></li>
            <li><span className="text-amber-400 font-bold">Cash on Delivery (COD)</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-blue-900/60 text-center text-sm text-gray-500">
        <p>{t.rights}</p>
      </div>
    </footer>
  );
};
