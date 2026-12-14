import React, { useState, useEffect } from 'react';
import { X, User as UserIcon, ShieldCheck, Package, CreditCard, LogOut, CheckCircle2 } from 'lucide-react';
import { User, Product, Order } from '../types';

interface UserProfileModalProps {
  currentUser: User;
  onClose: () => void;
  onLogout: () => void;
  onSelectProduct: (p: Product) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  currentUser,
  onClose,
  onLogout,
  onSelectProduct
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'orders' | 'profile'>('listings');
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [myOrders, setMyOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchUserData();
  }, [currentUser.id]);

  const fetchUserData = async () => {
    try {
      const pRes = await fetch(`/api/products`);
      if (pRes.ok) {
        const prods: Product[] = await pRes.json();
        setMyProducts(prods.filter(p => p.sellerId === currentUser.id));
      }
      const oRes = await fetch(`/api/orders?userId=${currentUser.id}`);
      if (oRes.ok) {
        const ords: Order[] = await oRes.json();
        setMyOrders(ords);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMyProducts(myProducts.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full h-[85vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-emerald-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src={currentUser.avatar} alt="" className="w-14 h-14 rounded-2xl object-cover border-2 border-white/30 shadow" />
            <div>
              <div className="flex items-center space-x-2" title="Verified Seller">
                <h3 className="font-black text-xl">{currentUser.name}</h3>
                {currentUser.isVerifiedSeller && (
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                )}
              </div>
              <p className="text-xs text-emerald-300">{currentUser.email} | {currentUser.phone}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-6">
          {[
            { id: 'listings', name: 'My Listings', icon: Package, count: myProducts.length },
            { id: 'orders', name: 'My Orders', icon: CreditCard, count: myOrders.length },
            { id: 'profile', name: 'Seller Status', icon: ShieldCheck }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-6 font-bold text-sm border-b-2 transition ${
                  activeTab === tab.id ? 'border-emerald-600 text-emerald-600 bg-white' : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
                {tab.count !== undefined && (
                  <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-full">{tab.count}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {activeTab === 'listings' && (
            <div className="space-y-4">
              {myProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Package className="w-12 h-12 mx-auto mb-2 opacity-40" />
                  <p>You haven't posted any listings yet.</p>
                </div>
              ) : (
                myProducts.map(p => (
                  <div key={p.id} className="bg-white rounded-2xl p-4 flex items-center justify-between border border-gray-200 shadow-sm">
                    <div className="flex items-center space-x-4 cursor-pointer" onClick={() => { onClose(); onSelectProduct(p); }}>
                      <img src={p.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-bold text-gray-900 line-clamp-1">{p.title}</h4>
                        <div className="text-emerald-600 font-bold text-sm mt-1">Rs. {p.price.toLocaleString('en-IN')}</div>
                        <span className="text-xs text-gray-400">{p.district}, {p.province}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteProduct(p.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-2 rounded-xl text-xs transition"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {myOrders.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <CreditCard className="w-12 h-12 mx-auto mb-2 opacity-40" />
                  <p>No purchase orders yet.</p>
                </div>
              ) : (
                myOrders.map(o => (
                  <div key={o.id} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs font-bold text-blue-900">{o.transactionId}</span>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">{o.status}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Payment via <strong>{o.paymentMethod}</strong></span>
                      <span className="font-black text-emerald-600">Rs. {o.amount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center font-black text-2xl">
                  {currentUser.isVerifiedSeller ? '✓' : '★'}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Seller Badge Status</h4>
                  <p className="text-sm text-gray-500">
                    {currentUser.isVerifiedSeller 
                      ? 'You are a Verified ReMarket Seller! Buyers trust your listings more.' 
                      : 'Get your seller account verified to boost buyer trust across Nepal.'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button 
                  onClick={onLogout}
                  className="bg-red-50 hover:bg-red-100 text-red-700 font-bold px-5 py-3 rounded-xl text-sm flex items-center space-x-2 transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout from Nepal ReMarket</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
