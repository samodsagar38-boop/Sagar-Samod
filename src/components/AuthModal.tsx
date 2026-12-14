import React, { useState } from 'react';
import { X, User as UserIcon, Phone, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [isPhoneMode, setIsPhoneMode] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: isPhoneMode ? undefined : email,
          phone: isPhoneMode ? phone : undefined,
          name: name || undefined
        })
      });
      if (res.ok) {
        const user = await res.json();
        onLogin(user);
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'google.user@gmail.com',
          name: 'Aayush Maharjan'
        })
      });
      if (res.ok) {
        const user = await res.json();
        onLogin(user);
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-gradient-to-tr from-emerald-600 via-teal-600 to-blue-900 text-white rounded-2xl flex flex-col items-center justify-center mx-auto mb-3 font-black shadow-xl shadow-emerald-600/30 border border-emerald-400/45 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
            <span className="text-base tracking-tighter leading-none relative z-10 font-extrabold">NR</span>
            <span className="text-[9px] text-emerald-200 font-bold uppercase tracking-widest relative z-10">NEPAL</span>
          </div>
          <h2 className="text-2xl font-black text-blue-900">Welcome to Nepal ReMarket</h2>
          <p className="text-xs text-gray-500 mt-1">Buy smart, sell easy across all 7 provinces!</p>
        </div>

        {/* Google Login Button */}
        <button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-white hover:bg-gray-50 text-gray-800 font-bold py-3 px-4 rounded-xl border border-gray-300 shadow-sm flex items-center justify-center space-x-3 mb-4 transition"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-3 text-xs text-gray-400 font-medium">OR</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        {/* Toggle Email / Phone */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
          <button 
            type="button"
            onClick={() => setIsPhoneMode(false)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${!isPhoneMode ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500'}`}
          >
            Email Login
          </button>
          <button 
            type="button"
            onClick={() => setIsPhoneMode(true)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${isPhoneMode ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500'}`}
          >
            Phone (+977)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
            <input 
              type="text"
              required
              placeholder="e.g. Suman Thapa"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
            />
          </div>

          {!isPhoneMode ? (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
              <input 
                type="email"
                required
                placeholder="e.g. suman@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Phone Number</label>
              <input 
                type="text"
                required
                placeholder="+977-9812345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
              />
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition transform active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Continue to ReMarket'}
          </button>
        </form>

      </div>
    </div>
  );
};
