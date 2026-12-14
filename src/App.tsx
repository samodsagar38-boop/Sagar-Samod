import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SellModal } from './components/SellModal';
import { AuthModal } from './components/AuthModal';
import { ChatModal } from './components/ChatModal';
import { PaymentModal } from './components/PaymentModal';
import { UserProfileModal } from './components/UserProfileModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { Category, ProvinceData, Product, User } from './types';
import { translations } from './utils/translations';
import { Sparkles, Filter, ArrowUpDown } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('remarket_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [provinces, setProvinces] = useState<ProvinceData[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedCondition, setSelectedCondition] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [lang, setLang] = useState<'en' | 'ne'>('en');

  // Modals
  const [showAuth, setShowAuth] = useState(false);
  const [showSell, setShowSell] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [paymentProduct, setPaymentProduct] = useState<Product | null>(null);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);

  const t = translations[lang];

  useEffect(() => {
    fetchMetadata();
    fetchProducts();
  }, [selectedCategory, selectedProvince, selectedCondition, sortBy, searchTerm]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('remarket_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('remarket_user');
    }
  }, [currentUser]);

  const fetchMetadata = async () => {
    try {
      const res = await fetch('/api/metadata');
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories);
        setProvinces(data.provinces);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      if (selectedProvince !== 'all') params.append('province', selectedProvince);
      if (selectedCondition !== 'all') params.append('condition', selectedCondition);
      if (sortBy) params.append('sort', sortBy);
      if (searchTerm) params.append('search', searchTerm);

      const res = await fetch(`/api/products?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowProfile(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800 antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Navigation */}
      <Navbar 
        currentUser={currentUser}
        onOpenAuth={() => setShowAuth(true)}
        onOpenSell={() => setShowSell(true)}
        onOpenChat={() => setShowChat(true)}
        onOpenProfile={() => setShowProfile(true)}
        onOpenAdmin={() => setShowAdmin(true)}
        lang={lang}
        setLang={setLang}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedProvince={selectedProvince}
        setSelectedProvince={setSelectedProvince}
        provinces={provinces}
        unreadMessagesCount={0}
      />

      {/* Hero Banner */}
      <Hero 
        lang={lang}
        onOpenSell={() => setShowSell(true)}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Popular Categories */}
      <CategoryGrid 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        lang={lang}
      />

      {/* Marketplace Feed & Filters */}
      <main id="marketplace-feed" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 w-full mb-16">
        
        {/* Filters Bar */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Filter className="w-5 h-5 text-emerald-600" />
            <h3 className="font-black text-blue-900 text-lg">
              {selectedCategory === 'all' ? t.latestListings : `${selectedCategory.toUpperCase()} Listings`}
            </h3>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
              {products.length} found
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Condition Filter */}
            <select 
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-700 outline-none cursor-pointer"
            >
              <option value="all">All Conditions</option>
              <option value="New">Brand New</option>
              <option value="Like New">Like New</option>
              <option value="Used">Used</option>
            </select>

            {/* Sort Filter */}
            <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-emerald-600" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="views">Most Viewed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-16 text-center space-y-4">
            <Sparkles className="w-12 h-12 text-emerald-600 mx-auto animate-pulse" />
            <h3 className="text-xl font-bold text-blue-900">No products found matching your filter</h3>
            <p className="text-sm text-gray-500">Try changing your category or location filters.</p>
            <button 
              onClick={() => { setSelectedCategory('all'); setSelectedProvince('all'); setSelectedCondition('all'); setSearchTerm(''); }}
              className="bg-emerald-600 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onSelect={(p) => setSelectedProduct(p)}
                lang={lang}
              />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Modals */}
      {showAuth && (
        <AuthModal 
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
        />
      )}

      {showSell && (
        <SellModal 
          onClose={() => setShowSell(false)}
          onSuccess={() => fetchProducts()}
          currentUser={currentUser}
          onOpenAuth={() => setShowAuth(true)}
          categories={categories}
          provinces={provinces}
          lang={lang}
        />
      )}

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          currentUser={currentUser}
          onStartChat={(p) => {
            if (!currentUser) {
              setShowAuth(true);
            } else {
              setChatProduct(p);
              setShowChat(true);
            }
          }}
          onOpenPayment={(p) => setPaymentProduct(p)}
          lang={lang}
        />
      )}

      {showChat && currentUser && (
        <ChatModal 
          currentUser={currentUser}
          onClose={() => setShowChat(false)}
          initialProduct={chatProduct}
        />
      )}

      {paymentProduct && currentUser && (
        <PaymentModal 
          product={paymentProduct}
          currentUser={currentUser}
          onClose={() => setPaymentProduct(null)}
          onOpenAuth={() => setShowAuth(true)}
        />
      )}

      {showProfile && currentUser && (
        <UserProfileModal 
          currentUser={currentUser}
          onClose={() => setShowProfile(false)}
          onLogout={handleLogout}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {showAdmin && currentUser && currentUser.role === 'admin' && (
        <AdminDashboard 
          currentUser={currentUser}
          onClose={() => setShowAdmin(false)}
        />
      )}

    </div>
  );
}
