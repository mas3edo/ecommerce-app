// Bundled demo catalog. Used automatically whenever Supabase is
// unreachable, unconfigured, or returns nothing, so the storefront
// always renders. When the real backend is live, Supabase data wins.

export const SEED_CATEGORIES = [
  { id: 1, name: "Laptops", description: "Powerful machines for work and play" },
  { id: 2, name: "Phones", description: "The latest smartphones" },
  { id: 3, name: "Audio", description: "Headphones, earbuds and speakers" },
  { id: 4, name: "Gaming", description: "Consoles and accessories" },
  { id: 5, name: "Accessories", description: "Chargers, hubs and more" },
];

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const SEED_PRODUCTS = [
  {
    id: 1, title: "Nova X1 Wireless Headphones", brand: "Nova",
    description: "Over-ear ANC headphones with 40-hour battery, multipoint Bluetooth and studio-tuned drivers.",
    price: 189, originalPrice: 249, rating: 4.7, reviews: 1320,
    category: "Audio", stock: 14, isHotDeal: true,
    image: img("photo-1505740420928-5e560c06d30e"),
  },
  {
    id: 2, title: "AeroBook Pro 14 Laptop", brand: "Aero",
    description: "14-inch 2.8K display, 16GB RAM, 512GB SSD, all-day battery in a 1.2kg aluminum body.",
    price: 1099, originalPrice: 1299, rating: 4.8, reviews: 864,
    category: "Laptops", stock: 9, ram: "16GB", storage: "512GB",
    image: img("photo-1496181133206-80ce9b88a853"),
  },
  {
    id: 3, title: "Pulse Smartwatch S2", brand: "Pulse",
    description: "AMOLED display, GPS, heart-rate and sleep tracking, 10-day battery, 5ATM water resistance.",
    price: 149, originalPrice: 199, rating: 4.5, reviews: 2310,
    category: "Accessories", stock: 22, isHotDeal: true,
    image: img("photo-1546868871-7041f2a55e12"),
  },
  {
    id: 4, title: "Orbit Phone 15", brand: "Orbit",
    description: "6.4-inch 120Hz OLED, 256GB storage, 50MP triple camera and 65W fast charging.",
    price: 749, originalPrice: 899, rating: 4.6, reviews: 540,
    category: "Phones", stock: 11,
    image: img("photo-1511707171634-5f897ff02aa9"),
  },
  {
    id: 5, title: "Thunder Gaming Console X", brand: "Thunder",
    description: "4K120 gaming, 1TB ultra-fast SSD, ray tracing and a whisper-quiet cooling system.",
    price: 499, originalPrice: 549, rating: 4.9, reviews: 3102,
    category: "Gaming", stock: 6, isHotDeal: true,
    image: img("photo-1606144042614-b2417e99c4e3"),
  },
  {
    id: 6, title: "EchoBuds Air", brand: "Nova",
    description: "True wireless earbuds with adaptive ANC, wireless charging and 30-hour total playtime.",
    price: 99, originalPrice: 129, rating: 4.4, reviews: 1876,
    category: "Audio", stock: 31,
    image: img("photo-1590658268037-6bf12165a8df"),
  },
  {
    id: 7, title: "Volt 140W GaN Charger", brand: "VoltLab",
    description: "Triple-port 140W GaN wall charger, charges a laptop and two devices at full speed.",
    price: 59, originalPrice: 79, rating: 4.7, reviews: 980,
    category: "Accessories", stock: 45,
    image: img("photo-1583863788434-e58a36330cf0"),
  },
  {
    id: 8, title: "AeroBook Go 13", brand: "Aero",
    description: "Feather-light 13-inch laptop, 8GB RAM, 256GB SSD, backlit keyboard, 14-hour battery.",
    price: 699, originalPrice: 849, rating: 4.3, reviews: 412,
    category: "Laptops", stock: 17, ram: "8GB", storage: "256GB",
    image: img("photo-1541807084-5c52b6b3adef"),
  },
  {
    id: 9, title: "Stratos Mechanical Keyboard", brand: "Thunder",
    description: "Hot-swappable switches, per-key RGB, aluminum frame and tri-mode connectivity.",
    price: 129, originalPrice: 159, rating: 4.6, reviews: 733,
    category: "Gaming", stock: 19,
    image: img("photo-1541140532154-b024d705b90a"),
  },
  {
    id: 10, title: "Orbit Phone 15 Ultra", brand: "Orbit",
    description: "Flagship 6.9-inch LTPO display, 512GB, 200MP camera with 10x optical zoom.",
    price: 1199, originalPrice: 1349, rating: 4.8, reviews: 296,
    category: "Phones", stock: 8, isHotDeal: true,
    image: img("photo-1598327105666-5b89351aff97"),
  },
  {
    id: 11, title: "BoomBox Portable Speaker", brand: "Nova",
    description: "360-degree sound, 24-hour battery, IP67 dust and waterproof, pair two for stereo.",
    price: 79, originalPrice: 99, rating: 4.5, reviews: 1504,
    category: "Audio", stock: 26,
    image: img("photo-1608043152269-423dbba4e7e1"),
  },
  {
    id: 12, title: "Vision 27 4K Monitor", brand: "VoltLab",
    description: "27-inch 4K IPS, 144Hz, 98% DCI-P3, USB-C 90W charging, height-adjustable stand.",
    price: 399, originalPrice: 499, rating: 4.7, reviews: 621,
    category: "Accessories", stock: 12, isHotDeal: true,
    image: img("photo-1527443224154-c4a3942d3acf"),
  },
].map((p) => ({
  ...p,
  // Aliases matching the mixed column names used across the codebase
  name: p.title,
  original_price: p.originalPrice,
  image_url: p.image,
}));
