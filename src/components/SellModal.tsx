import React, { useState } from 'react';
import { X, PlusCircle, Upload, CheckCircle2, MapPin } from 'lucide-react';
import { Category, ProvinceData, User } from '../types';
import { translations } from '../utils/translations';

interface SellModalProps {
  onClose: () => void;
  onSuccess: () => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  categories: Category[];
  provinces: ProvinceData[];
  lang: 'en' | 'ne';
}

export const SellModal: React.FC<SellModalProps> = ({
  onClose,
  onSuccess,
  currentUser,
  onOpenAuth,
  categories,
  provinces,
  lang
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(categories[0]?.id || 'mobile');
  const [condition, setCondition] = useState<'New' | 'Like New' | 'Used'>('Like New');
  const [selectedProvince, setSelectedProvince] = useState(provinces[2]?.name || 'Bagmati Province');
  const [selectedDistrict, setSelectedDistrict] = useState(provinces[2]?.districts[0] || 'Kathmandu');
  const [city, setCity] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'
  ]);
  const [phone, setPhone] = useState(currentUser?.phone || '+977-9800000000');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const t = translations[lang];

  // Update districts when province changes
  const provinceObj = provinces.find(p => p.name === selectedProvince);
  const currentDistricts = provinceObj ? provinceObj.districts : [];

  const handleAddImage = () => {
    if (imageUrl) {
      setImages([...images, imageUrl]);
      setImageUrl('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please login first to post a listing.');
      onOpenAuth();
      return;
    }
    if (!title || !price) {
      alert('Please fill in title and price.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          category,
          condition,
          province: selectedProvince,
          district: selectedDistrict,
          city: city || selectedDistrict,
          images,
          sellerId: currentUser.id,
          sellerName: currentUser.name,
          sellerPhone: phone,
          sellerWhatsapp: phone
        })
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <PlusCircle className="w-4 h-4" />
              <span>Nepal ReMarket Listing</span>
            </div>
            <h2 className="text-2xl font-black text-blue-900">Sell Your Product</h2>
            <p className="text-sm text-gray-500">Reach thousands of buyers across Nepal instantly</p>
          </div>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-emerald-900">Listing Published Successfully!</h3>
              <p className="text-sm text-emerald-700">Your item is now live for buyers across Nepal.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Product Title *</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. iPhone 13 128GB Midnight (Like New)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                />
              </div>

              {/* Category & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Category *</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Condition *</label>
                  <select 
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  >
                    <option value="New">Brand New</option>
                    <option value="Like New">Like New (Mint Condition)</option>
                    <option value="Used">Used</option>
                  </select>
                </div>
              </div>

              {/* Price in NPR */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Selling Price (NPR - Rs.) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-sm font-bold text-gray-400">Rs.</span>
                  <input 
                    type="number"
                    required
                    placeholder="e.g. 75000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition font-bold text-emerald-600"
                  />
                </div>
              </div>

              {/* Location: Province & District */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Province *</label>
                  <select 
                    value={selectedProvince}
                    onChange={(e) => {
                      setSelectedProvince(e.target.value);
                      const p = provinces.find(x => x.name === e.target.value);
                      if (p && p.districts.length > 0) setSelectedDistrict(p.districts[0]);
                    }}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  >
                    {provinces.map(p => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">District *</label>
                  <select 
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  >
                    {currentDistricts.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City / Area</label>
                  <input 
                    type="text"
                    placeholder="e.g. Lakeside, Pokhara"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  />
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Product Photos (Upload from Device or URL)</label>
                <div className="flex flex-col sm:flex-row gap-2 mb-2">
                  <input 
                    type="url"
                    placeholder="Paste image URL (Unsplash or direct link)"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                  />
                  <button 
                    type="button"
                    onClick={handleAddImage}
                    className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition shrink-0"
                  >
                    Add URL
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <label className="cursor-pointer bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition">
                    <Upload className="w-4 h-4 text-emerald-600" />
                    <span>Upload Photos from Device</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple 
                      onChange={(e) => {
                        const files = e.target.files;
                        if (!files) return;
                        Array.from(files).forEach((file) => {
                          const reader = new FileReader();
                          reader.onload = (uploadEvent) => {
                            if (uploadEvent.target?.result) {
                              setImages(prev => [...prev, uploadEvent.target!.result as string]);
                            }
                          };
                          reader.readAsDataURL(file);
                        });
                      }}
                      className="hidden" 
                    />
                  </label>
                  <span className="text-[11px] text-gray-400">Supports JPG, PNG, WEBP</span>
                </div>

                <div className="flex gap-2 overflow-x-auto py-1">
                  {images.map((img, idx) => (
                    <div key={idx} className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border relative group">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => setImages(images.filter((_, i) => i !== idx))}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition text-[10px]"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Product Description</label>
                <textarea 
                  rows={3}
                  placeholder="Mention usage duration, bill availability, reason for selling..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                ></textarea>
              </div>

              {/* Contact Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone / WhatsApp *</label>
                <input 
                  type="text"
                  required
                  placeholder="+977-98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-emerald-500 outline-none transition"
                />
              </div>

              <button 
                type="submit"
                disabled={submitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-base shadow-lg shadow-emerald-600/30 transition transform active:scale-95 disabled:opacity-50"
              >
                {submitting ? 'Publishing...' : 'Publish Listing Now'}
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
