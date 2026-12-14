import React from 'react';
import { Search, MapPin, PlusCircle, MessageSquare, User as UserIcon, ShieldAlert, Globe, LogOut, Heart } from 'lucide-react';
import { User, ProvinceData } from '../types';
import { translations } from '../utils/translations';

interface NavbarProps {
  currentUser: User | null;
  onOpenAuth: () => void;
  onOpenSell: () => void;
  onOpenChat: () => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
  lang: 'en' | 'ne';
  setLang: (l: 'en' | 'ne') => void;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  selectedProvince: string;
  setSelectedProvince: (p: string) => void;
  provinces: ProvinceData[];
  unreadMessagesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onOpenAuth,
  onOpenSell,
  onOpenChat,
  onOpenProfile,
  onOpenAdmin,
  lang,
  setLang,
  searchTerm,
  setSearchTerm,
  selectedProvince,
  setSelectedProvince,
  provinces,
  unreadMessagesCount
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-100">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-emerald-800 to-blue-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span>🇳🇵 Nepal's Premier Marketplace | Free Listing | eSewa, Khalti & IME Pay Supported</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
              className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded transition"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="font-semibold">{lang === 'en' ? 'नेपाली' : 'English'}</span>
            </button>
            <span className="hidden sm:inline">Support: +977-9800000000</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-12 h-12 bg-gradient-to-tr from-emerald-600 via-teal-600 to-blue-900 rounded-2xl flex flex-col items-center justify-center text-white font-black shadow-lg shadow-emerald-600/30 border border-emerald-400/45 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
              <span className="text-sm tracking-tighter leading-none relative z-10 font-extrabold">NR</span>
              <span className="text-[8px] text-emerald-200 font-bold uppercase tracking-widest relative z-10">NEPAL</span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight leading-none">
                {t.appName}
              </h1>
              <p className="text-xs text-emerald-600 font-medium">{t.tagline}</p>
            </div>
          </div>

          {/* Location Selector (Desktop) */}
          <div className="hidden lg:flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <MapPin className="w-4 h-4 text-emerald-600 mr-2 shrink-0" />
            <select 
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="bg-transparent border-none outline-none text-gray-700 font-medium cursor-pointer"
            >
              <option value="all">All Nepal (7 Provinces)</option>
              {provinces.map(p => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:flex items-center relative">
            <input 
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100 border border-transparent focus:border-emerald-500 focus:bg-white rounded-xl py-2.5 pl-4 pr-12 text-sm transition outline-none"
            />
            <button className="absolute right-1 bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg transition">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {currentUser && currentUser.role === 'admin' && (
              <button 
                onClick={onOpenAdmin}
                className="hidden xl:flex items-center space-x-1 bg-amber-50 hover:bg-amber-100 text-amber-800 px-3 py-2 rounded-xl text-xs font-bold border border-amber-200 transition"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Admin</span>
              </button>
            )}

            {currentUser && (
              <button 
                onClick={onOpenChat}
                className="relative p-2.5 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-600 text-gray-700 rounded-xl transition"
                title="Messages"
              >
                <MessageSquare className="w-5 h-5" />
                {unreadMessagesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {unreadMessagesCount}
                  </span>
                )}
              </button>
            )}

            <button 
              onClick={onOpenSell}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-sm flex items-center space-x-1.5 shadow-md shadow-emerald-600/20 transition transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t.sellItem}</span>
              <span className="sm:hidden">Sell</span>
            </button>

            {currentUser ? (
              <button 
                onClick={onOpenProfile}
                className="flex items-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-900 px-3 py-2 rounded-xl transition border border-blue-200"
              >
                <img src={currentUser.avatar} alt={currentUser.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="text-xs font-bold hidden md:inline truncate max-w-[100px]">{currentUser.name}</span>
              </button>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="bg-blue-900 hover:bg-blue-800 text-white px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-sm flex items-center space-x-1.5 transition shadow-sm"
              >
                <UserIcon className="w-4 h-4" />
                <span>{t.login}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden flex items-center relative">
          <input 
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-100 border border-transparent focus:border-emerald-500 focus:bg-white rounded-xl py-2 pl-4 pr-10 text-sm transition outline-none"
          />
          <Search className="absolute right-3 w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
};
