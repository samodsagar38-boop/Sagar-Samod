import React from 'react';
import { Smartphone, Laptop, Bike, Car, Tv, Shirt, Armchair, Refrigerator, Dumbbell, BookOpen, Sprout, Package } from 'lucide-react';
import { Category } from '../types';
import { translations } from '../utils/translations';

interface CategoryGridProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  lang: 'en' | 'ne';
}

const iconMap: Record<string, any> = {
  Smartphone,
  Laptop,
  Bike,
  Car,
  Tv,
  Shirt,
  Armchair,
  Refrigerator,
  Dumbbell,
  BookOpen,
  Sprout,
  Package
};

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, selectedCategory, setSelectedCategory, lang }) => {
  const t = translations[lang];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-blue-900 tracking-tight">{t.popularCategories}</h2>
          <p className="text-sm text-gray-500">Browse second-hand and brand new items across Nepal</p>
        </div>
        {selectedCategory !== 'all' && (
          <button 
            onClick={() => setSelectedCategory('all')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition"
          >
            Show All Categories
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div 
          onClick={() => setSelectedCategory('all')}
          className={`cursor-pointer rounded-2xl p-4 flex flex-col items-center text-center transition-all duration-200 border ${
            selectedCategory === 'all'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/20'
              : 'bg-white hover:bg-gray-50 text-gray-800 border-gray-200 shadow-sm'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600'}`}>
            <Package className="w-6 h-6" />
          </div>
          <span className="font-bold text-sm">{t.allCategories}</span>
        </div>

        {categories.map((cat) => {
          const IconComponent = iconMap[cat.icon] || Package;
          const isSelected = selectedCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer rounded-2xl p-4 flex flex-col items-center text-center transition-all duration-200 border ${
                isSelected
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/20'
                  : 'bg-white hover:bg-emerald-50/50 text-gray-800 border-gray-200 shadow-sm hover:border-emerald-200'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition ${
                isSelected ? 'bg-white/25 text-white' : 'bg-emerald-50 text-emerald-600'
              }`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <span className="font-bold text-xs sm:text-sm line-clamp-1">{cat.name}</span>
              <span className={`text-[10px] mt-1 ${isSelected ? 'text-emerald-100' : 'text-gray-400'}`}>
                {cat.count} items
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
