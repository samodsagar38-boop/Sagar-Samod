import React, { useState } from 'react';
import { X, CreditCard, CheckCircle2, ShieldCheck, Smartphone } from 'lucide-react';
import { Product, User } from '../types';

interface PaymentModalProps {
  product: Product;
  currentUser: User | null;
  onClose: () => void;
  onOpenAuth: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  product,
  currentUser,
  onClose,
  onOpenAuth
}) => {
  const [method, setMethod] = useState<'eSewa' | 'Khalti' | 'IME Pay' | 'COD'>('eSewa');
  const [phoneNumber, setPhoneNumber] = useState(currentUser?.phone || '');
  const [loading, setLoading] = useState(false);
  const [successOrder, setSuccessOrder] = useState<any>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please login to proceed with checkout.');
      onOpenAuth();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          buyerId: currentUser.id,
          amount: product.price,
          paymentMethod: method
        })
      });

      if (res.ok) {
        const order = await res.json();
        setSuccessOrder(order);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-2 shadow">
            <CreditCard className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-blue-900">Nepal Secure Checkout</h2>
          <p className="text-xs text-gray-500">Pay securely with Nepal's leading digital wallets</p>
        </div>

        {successOrder ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-emerald-900">Order Placed Successfully!</h3>
            <p className="text-xs text-emerald-700">Transaction ID: <span className="font-mono font-bold">{successOrder.transactionId}</span></p>
            <p className="text-xs text-gray-600">Method: <strong>{successOrder.paymentMethod}</strong> | Amount: <strong>Rs. {product.price.toLocaleString('en-IN')}</strong></p>
            <button 
              onClick={onClose}
              className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-4 flex items-center space-x-3 border border-gray-100">
              <img src={product.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{product.title}</h4>
                <div className="text-emerald-600 font-black text-base mt-1">Rs. {product.price.toLocaleString('en-IN')}</div>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">Select Payment Method *</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'eSewa', name: 'eSewa Pay', desc: 'Instant Wallet', color: 'bg-emerald-50 border-emerald-500 text-emerald-900' },
                    { id: 'Khalti', name: 'Khalti', desc: 'Digital Wallet', color: 'bg-purple-50 border-purple-500 text-purple-900' },
                    { id: 'IME Pay', name: 'IME Pay', desc: 'Secure Mobile Pay', color: 'bg-blue-50 border-blue-500 text-blue-900' },
                    { id: 'COD', name: 'Cash on Delivery', desc: 'Pay when received', color: 'bg-amber-50 border-amber-500 text-amber-900' }
                  ].map(m => (
                    <div 
                      key={m.id}
                      onClick={() => setMethod(m.id as any)}
                      className={`cursor-pointer rounded-2xl p-3 border-2 transition ${method === m.id ? m.color + ' ring-2 ring-emerald-500/20' : 'bg-white border-gray-200 text-gray-700'}`}
                    >
                      <div className="font-bold text-sm">{m.name}</div>
                      <div className="text-[10px] text-gray-500">{m.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {method !== 'COD' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{method} Mobile Number *</label>
                  <input 
                    type="text"
                    required
                    placeholder="98XXXXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  />
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition transform active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Processing Secure Payment...' : `Pay Rs. ${product.price.toLocaleString('en-IN')} via ${method}`}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
