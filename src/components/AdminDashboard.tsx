import React, { useState, useEffect } from 'react';
import { X, ShieldAlert, Users, Package, CreditCard, TrendingUp, Trash2, CheckCircle2 } from 'lucide-react';
import { User, Product, Order } from '../types';

interface AdminDashboardProps {
  currentUser: User;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUser, onClose }) => {
  const [stats, setStats] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'users' | 'orders'>('products');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Remove this product listing?')) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      if (res.ok) fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleVerify = async (userId: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/verify`, { method: 'PUT' });
      if (res.ok) fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  if (!stats) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-emerald-950 text-white p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center text-emerald-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-2xl">Nepal ReMarket Admin Dashboard</h3>
              <p className="text-xs text-emerald-300">Marketplace Management & Moderation</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 border-b border-gray-200">
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <div className="text-gray-400 text-xs font-bold mb-1">Total Users</div>
            <div className="text-2xl font-black text-blue-900">{stats.totalUsers}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <div className="text-gray-400 text-xs font-bold mb-1">Active Listings</div>
            <div className="text-2xl font-black text-emerald-600">{stats.totalProducts}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <div className="text-gray-400 text-xs font-bold mb-1">Orders Processed</div>
            <div className="text-2xl font-black text-purple-600">{stats.totalOrders}</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <div className="text-gray-400 text-xs font-bold mb-1">Marketplace GMV</div>
            <div className="text-2xl font-black text-amber-600">Rs. {stats.totalRevenue.toLocaleString('en-IN')}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 bg-white px-6">
          {[
            { id: 'products', name: 'Manage Products', count: stats.products.length },
            { id: 'users', name: 'Manage Users', count: stats.users.length },
            { id: 'orders', name: 'Transactions', count: stats.orders.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 px-6 font-bold text-sm border-b-2 transition ${
                activeTab === tab.id ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.name} ({tab.count})
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {activeTab === 'products' && (
            <div className="space-y-3">
              {stats.products.map((p: Product) => (
                <div key={p.id} className="bg-white rounded-2xl p-4 flex items-center justify-between border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-4">
                    <img src={p.images[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{p.title}</h4>
                      <div className="text-emerald-600 font-black text-xs mt-1">Rs. {p.price.toLocaleString('en-IN')} | {p.sellerName}</div>
                      <span className="text-[11px] text-gray-400">{p.district}, {p.province}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeleteProduct(p.id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition"
                    title="Remove Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-3">
              {stats.users.map((u: User) => (
                <div key={u.id} className="bg-white rounded-2xl p-4 flex items-center justify-between border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-4">
                    <img src={u.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{u.name}</h4>
                      <p className="text-xs text-gray-500">{u.email} | {u.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${u.isVerifiedSeller ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'}`}>
                      {u.isVerifiedSeller ? 'Verified Seller' : 'Standard'}
                    </span>
                    <button 
                      onClick={() => handleToggleVerify(u.id)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold px-3 py-2 rounded-xl text-xs transition"
                    >
                      {u.isVerifiedSeller ? 'Revoke Verify' : 'Verify Seller'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              {stats.orders.map((o: Order) => (
                <div key={o.id} className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="font-mono font-bold text-xs text-blue-900">{o.transactionId}</span>
                    <div className="text-sm font-bold text-gray-800 mt-1">Method: {o.paymentMethod}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-600 font-black text-base">Rs. {o.amount.toLocaleString('en-IN')}</div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
