import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

// Initial seed data
const initialData = {
  users: [
    {
      id: 'usr_admin',
      name: 'Admin ReMarket',
      email: 'admin@nepalremarket.com',
      phone: '+977-9800000000',
      role: 'admin',
      isVerifiedSeller: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_1',
      name: 'Bishal Shrestha',
      email: 'bishal@gmail.com',
      phone: '+977-9841234567',
      role: 'user',
      isVerifiedSeller: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_2',
      name: 'Sunita Gurung',
      email: 'sunita.g@gmail.com',
      phone: '+977-9818987654',
      role: 'user',
      isVerifiedSeller: false,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      province: 'Gandaki Province',
      district: 'Kaski (Pokhara)',
      createdAt: new Date().toISOString()
    }
  ],
  categories: [
    { id: 'mobile', name: 'Mobile Phones', icon: 'Smartphone', count: 142 },
    { id: 'laptop', name: 'Laptops & Computers', icon: 'Laptop', count: 98 },
    { id: 'motorcycle', name: 'Motorcycles & Scooters', icon: 'Bike', count: 76 },
    { id: 'car', name: 'Cars & Vehicles', icon: 'Car', count: 34 },
    { id: 'electronics', name: 'Electronics', icon: 'Tv', count: 189 },
    { id: 'fashion', name: 'Fashion & Clothing', icon: 'Shirt', count: 210 },
    { id: 'furniture', name: 'Furniture', icon: 'Armchair', count: 115 },
    { id: 'appliances', name: 'Home Appliances', icon: 'Refrigerator', count: 88 },
    { id: 'sports', name: 'Sports Equipment', icon: 'Dumbbell', count: 45 },
    { id: 'books', name: 'Books & Education', icon: 'BookOpen', count: 130 },
    { id: 'agriculture', name: 'Agriculture Equipment', icon: 'Sprout', count: 29 },
    { id: 'beauty', name: 'Health & Beauty / Lotion', icon: 'Sparkles', count: 64 },
    { id: 'other', name: 'Other Products', icon: 'Package', count: 67 }
  ],
  provinces: [
    { name: 'Koshi Province', districts: ['Morang', 'Jhapa', 'Sunsari', 'Ilam', 'Dhankuta'] },
    { name: 'Madhesh Province', districts: ['Dhanusha (Janakpur)', 'Parsa (Birgunj)', 'Saptari', 'Siraha', 'Mahottari'] },
    { name: 'Bagmati Province', districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Chitwan', 'Kavrepalanchok', 'Makwanpur (Hetauda)'] },
    { name: 'Gandaki Province', districts: ['Kaski (Pokhara)', 'Tanahu', 'Gorkha', 'Syangja', 'Nawalpur'] },
    { name: 'Lumbini Province', districts: ['Rupandehi (Butwal/Bhairahawa)', 'Banke (Nepalgunj)', 'Dang', 'Kapilvastu', 'Bardiya'] },
    { name: 'Karnali Province', districts: ['Surkhet', 'Jumla', 'Dailekh', 'Kalikot'] },
    { name: 'Sudurpashchim Province', districts: ['Kailali (Dhangadhi)', 'Kanchanpur', 'Doti', 'Dadeldhura'] }
  ],
  products: [
    {
      id: 'prod_lotion_1',
      title: 'Himalayan Herbal Deep Nourishing Body Lotion & Skincare (400ml)',
      description: '100% natural herbal body lotion enriched with Aloe Vera, Almond Oil, and Vitamin E. Keeps skin soft and glowing during all Nepali seasons. Brand new sealed pack.',
      price: 1250,
      category: 'beauty',
      condition: 'New',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      city: 'Thamel',
      images: [
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800',
        'https://images.unsplash.com/photo-1608248597359-f529124a9193?w=800'
      ],
      sellerId: 'usr_2',
      sellerName: 'Sunita Gurung',
      sellerPhone: '+977-9818987654',
      sellerWhatsapp: '+9779818987654',
      isFeatured: true,
      isDeal: true,
      dealDiscount: 'Best Skincare',
      status: 'approved',
      views: 215,
      createdAt: new Date().toISOString()
    },
    {
      id: 'prod_1',
      title: 'iPhone 14 Pro Max 256GB - Deep Purple (Like New with Bill & Box)',
      description: 'Barely 6 months used, battery health 98%, scratchless screen protector applied from day one. Comes with original adapter, box, and purchase bill from FutureWorld Kathmandu. Price slightly negotiable for serious buyers.',
      price: 135000,
      category: 'mobile',
      condition: 'Like New',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      city: 'New Road',
      images: [
        'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800',
        'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800'
      ],
      sellerId: 'usr_1',
      sellerName: 'Bishal Shrestha',
      sellerPhone: '+977-9841234567',
      sellerWhatsapp: '+9779841234567',
      isFeatured: true,
      isDeal: true,
      dealDiscount: '10% OFF',
      status: 'approved',
      views: 342,
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'prod_2',
      title: 'Honda Dio BS6 Scooter 2022 Model (Matte Blue)',
      description: 'Single owner, only 14,000 km driven. Serviced regularly at authorized Honda service center in Pokhara. Bluebook updated till 2082 BS. Transfer possible immediately.',
      price: 185000,
      category: 'motorcycle',
      condition: 'Used',
      province: 'Gandaki Province',
      district: 'Kaski (Pokhara)',
      city: 'Lakeside',
      images: [
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800',
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'
      ],
      sellerId: 'usr_2',
      sellerName: 'Sunita Gurung',
      sellerPhone: '+977-9818987654',
      sellerWhatsapp: '+9779818987654',
      isFeatured: true,
      isDeal: false,
      status: 'approved',
      views: 512,
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
    },
    {
      id: 'prod_3',
      title: 'MacBook Pro 16 M2 Max (32GB RAM, 1TB SSD)',
      description: 'Professional video editing laptop in pristine condition. Battery cycle count only 45. Includes protective hard case and original 140W fast charger.',
      price: 265000,
      category: 'laptop',
      condition: 'Like New',
      province: 'Bagmati Province',
      district: 'Lalitpur',
      city: 'Jhamsikhel',
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
        'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800'
      ],
      sellerId: 'usr_1',
      sellerName: 'Bishal Shrestha',
      sellerPhone: '+977-9841234567',
      sellerWhatsapp: '+9779841234567',
      isFeatured: true,
      isDeal: true,
      dealDiscount: 'Hot Deal',
      status: 'approved',
      views: 819,
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
    },
    {
      id: 'prod_4',
      title: 'Samsung 55 inch Crystal 4K UHD Smart TV (Model 2023)',
      description: 'Crystal clear picture quality with HDR10+, voice assistant remote, Netflix and YouTube built-in. Moving abroad sale.',
      price: 52000,
      category: 'electronics',
      condition: 'Used',
      province: 'Bagmati Province',
      district: 'Bhaktapur',
      city: 'Suryabinayak',
      images: [
        'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800'
      ],
      sellerId: 'usr_2',
      sellerName: 'Sunita Gurung',
      sellerPhone: '+977-9818987654',
      sellerWhatsapp: '+9779818987654',
      isFeatured: false,
      isDeal: false,
      status: 'approved',
      views: 189,
      createdAt: new Date(Date.now() - 3600000 * 72).toISOString()
    },
    {
      id: 'prod_5',
      title: 'Wooden L-Shaped Office/Study Desk with Storage Drawers',
      description: 'Heavy duty engineered wood table suitable for coding or WFH. Custom made in Kathmandu. Excellent condition.',
      price: 14500,
      category: 'furniture',
      condition: 'Like New',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      city: 'Baneshwor',
      images: [
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800'
      ],
      sellerId: 'usr_1',
      sellerName: 'Bishal Shrestha',
      sellerPhone: '+977-9841234567',
      sellerWhatsapp: '+9779841234567',
      isFeatured: false,
      isDeal: false,
      status: 'approved',
      views: 95,
      createdAt: new Date(Date.now() - 3600000 * 96).toISOString()
    },
    {
      id: 'prod_6',
      title: 'Yamaha FZ-S FI Version 3.0 (Dark Knight Edition)',
      description: 'Model 2021, mileage 45 km/l. Comprehensive insurance valid. Serviced timely with synthetic engine oil.',
      price: 215000,
      category: 'motorcycle',
      condition: 'Used',
      province: 'Lumbini Province',
      district: 'Rupandehi (Butwal/Bhairahawa)',
      city: 'Traffic Chowk, Butwal',
      images: [
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'
      ],
      sellerId: 'usr_2',
      sellerName: 'Sunita Gurung',
      sellerPhone: '+977-9818987654',
      sellerWhatsapp: '+9779818987654',
      isFeatured: true,
      isDeal: true,
      dealDiscount: 'Rs. 10k Off',
      status: 'approved',
      views: 430,
      createdAt: new Date(Date.now() - 3600000 * 120).toISOString()
    }
  ],
  messages: [
    {
      id: 'msg_1',
      productId: 'prod_1',
      buyerId: 'usr_2',
      sellerId: 'usr_1',
      senderId: 'usr_2',
      text: 'Namaste! Is this iPhone 14 Pro Max still available? Can we meet in Kathmandu for inspection?',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      offerAmount: null
    },
    {
      id: 'msg_2',
      productId: 'prod_1',
      buyerId: 'usr_2',
      sellerId: 'usr_1',
      senderId: 'usr_1',
      text: 'Namaste Sunita ji! Yes, available. We can meet at Civil Mall Sundhara tomorrow afternoon.',
      createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
      offerAmount: null
    }
  ],
  offers: [
    {
      id: 'off_1',
      productId: 'prod_1',
      buyerId: 'usr_2',
      sellerId: 'usr_1',
      amount: 128000,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
  ],
  orders: [],
  reports: []
};

// Load or initialize data file
function loadData() {
  if (fs.existsSync(DATA_FILE)) {
    try {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(content);
    } catch (e) {
      console.error('Error reading data.json, resetting to default', e);
    }
  }
  saveData(initialData);
  return initialData;
}

function saveData(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

let db = loadData();

// API Routes

// Get metadata/config (categories, provinces)
app.get('/api/metadata', (req, res) => {
  res.json({
    categories: db.categories,
    provinces: db.provinces
  });
});

// Get all products with filters
app.get('/api/products', (req, res) => {
  const { category, search, province, district, condition, minPrice, maxPrice, sort, featured, deal } = req.query;
  let items = [...db.products];

  if (category && category !== 'all') {
    items = items.filter(p => p.category === category);
  }
  if (province && province !== 'all') {
    items = items.filter(p => p.province === province);
  }
  if (district && district !== 'all') {
    items = items.filter(p => p.district === district);
  }
  if (condition && condition !== 'all') {
    items = items.filter(p => p.condition === condition);
  }
  if (featured === 'true') {
    items = items.filter(p => p.isFeatured);
  }
  if (deal === 'true') {
    items = items.filter(p => p.isDeal);
  }
  if (minPrice) {
    items = items.filter(p => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    items = items.filter(p => p.price <= Number(maxPrice));
  }
  if (search) {
    const q = String(search).toLowerCase();
    items = items.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.city.toLowerCase().includes(q));
  }

  // Sorting
  if (sort === 'price_asc') {
    items.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    items.sort((a, b) => b.price - a.price);
  } else if (sort === 'views') {
    items.sort((a, b) => b.views - a.views);
  } else {
    // newest
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  res.json(items);
});

// Get single product and increment views
app.get('/api/products/:id', (req, res) => {
  const product = db.products.find((p: any) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  product.views = (product.views || 0) + 1;
  saveData(db);
  res.json(product);
});

// Create product listing
app.post('/api/products', (req, res) => {
  const { title, description, price, category, condition, province, district, city, images, sellerId, sellerName, sellerPhone, sellerWhatsapp } = req.body;
  if (!title || !price || !category || !sellerId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newProduct = {
    id: 'prod_' + Date.now(),
    title,
    description: description || '',
    price: Number(price),
    category,
    condition: condition || 'Used',
    province: province || 'Bagmati Province',
    district: district || 'Kathmandu',
    city: city || 'Kathmandu',
    images: images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'],
    sellerId,
    sellerName: sellerName || 'ReMarket User',
    sellerPhone: sellerPhone || '+977-9800000000',
    sellerWhatsapp: sellerWhatsapp || sellerPhone || '+9779800000000',
    isFeatured: false,
    isDeal: false,
    status: 'approved', // auto approve for smooth demo
    views: 1,
    createdAt: new Date().toISOString()
  };

  db.products.unshift(newProduct);
  saveData(db);
  res.status(201).json(newProduct);
});

// User login / register mock
app.post('/api/auth/login', (req, res) => {
  const { email, phone, name } = req.body;
  let user = db.users.find((u: any) => (email && u.email === email) || (phone && u.phone === phone));
  if (!user) {
    // create user
    user = {
      id: 'usr_' + Date.now(),
      name: name || (email ? email.split('@')[0] : 'Nepal User'),
      email: email || `${phone}@remarket.np`,
      phone: phone || '+977-9800000000',
      role: 'user',
      isVerifiedSeller: false,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      province: 'Bagmati Province',
      district: 'Kathmandu',
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    saveData(db);
  }
  res.json(user);
});

// Update user profile / seller verification
app.put('/api/users/:id', (req, res) => {
  const user = db.users.find((u: any) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const { name, phone, province, district, avatar, isVerifiedSeller } = req.body;
  if (name !== undefined) user.name = name;
  if (phone !== undefined) user.phone = phone;
  if (province !== undefined) user.province = province;
  if (district !== undefined) user.district = district;
  if (avatar !== undefined) user.avatar = avatar;
  if (isVerifiedSeller !== undefined) user.isVerifiedSeller = isVerifiedSeller;

  saveData(db);
  res.json(user);
});

// Messages & Chat
app.get('/api/messages', (req, res) => {
  const { userId, productId } = req.query;
  let msgs = [...db.messages];
  if (productId) {
    msgs = msgs.filter((m: any) => m.productId === productId);
  }
  if (userId) {
    msgs = msgs.filter((m: any) => m.buyerId === userId || m.sellerId === userId);
  }
  res.json(msgs);
});

app.post('/api/messages', (req, res) => {
  const { productId, buyerId, sellerId, senderId, text, offerAmount } = req.body;
  const newMsg = {
    id: 'msg_' + Date.now(),
    productId,
    buyerId,
    sellerId,
    senderId,
    text,
    offerAmount: offerAmount ? Number(offerAmount) : null,
    createdAt: new Date().toISOString()
  };
  db.messages.push(newMsg);

  if (offerAmount) {
    db.offers.push({
      id: 'off_' + Date.now(),
      productId,
      buyerId,
      sellerId,
      amount: Number(offerAmount),
      status: 'pending',
      createdAt: new Date().toISOString()
    });
  }

  saveData(db);
  res.status(201).json(newMsg);
});

// Offers
app.get('/api/offers', (req, res) => {
  const { userId } = req.query;
  let offers = [...db.offers];
  if (userId) {
    offers = offers.filter((o: any) => o.buyerId === userId || o.sellerId === userId);
  }
  res.json(offers);
});

app.put('/api/offers/:id', (req, res) => {
  const offer = db.offers.find((o: any) => o.id === req.params.id);
  if (!offer) return res.status(404).json({ error: 'Offer not found' });
  const { status } = req.body; // accepted, rejected
  offer.status = status;
  saveData(db);
  res.json(offer);
});

// Nepal Payments & Orders
app.post('/api/orders', (req, res) => {
  const { productId, buyerId, amount, paymentMethod, transactionId } = req.body;
  const order = {
    id: 'ord_' + Date.now(),
    productId,
    buyerId,
    amount,
    paymentMethod, // eSewa, Khalti, IME Pay, COD
    transactionId: transactionId || 'NP-' + Math.floor(100000 + Math.random() * 900000),
    status: paymentMethod === 'COD' ? 'Pending COD' : 'Paid & Confirmed',
    createdAt: new Date().toISOString()
  };
  db.orders.push(order);
  saveData(db);
  res.status(201).json(order);
});

app.get('/api/orders', (req, res) => {
  const { userId } = req.query;
  let ords = [...db.orders];
  if (userId) {
    ords = ords.filter((o: any) => o.buyerId === userId);
  }
  res.json(ords);
});

// Admin Dashboard stats & actions
app.get('/api/admin/stats', (req, res) => {
  const totalUsers = db.users.length;
  const totalProducts = db.products.length;
  const totalOrders = db.orders.length;
  const totalRevenue = db.orders.reduce((sum: number, o: any) => sum + (o.amount || 0), 0);
  res.json({
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue,
    users: db.users,
    products: db.products,
    orders: db.orders
  });
});

app.delete('/api/admin/products/:id', (req, res) => {
  db.products = db.products.filter((p: any) => p.id !== req.params.id);
  saveData(db);
  res.json({ success: true });
});

app.put('/api/admin/users/:id/verify', (req, res) => {
  const user = db.users.find((u: any) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  user.isVerifiedSeller = !user.isVerifiedSeller;
  saveData(db);
  res.json(user);
});

// Mount Vite middleware in development
if (process.env.NODE_ENV !== 'production') {
  import('vite').then(async ({ createServer }) => {
    const viteServer = await createServer({
      server: { middlewareMode: true }
    });
    app.use(viteServer.middlewares);
  });
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Nepal ReMarket server running on port ${PORT}`);
});
