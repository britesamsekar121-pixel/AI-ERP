// Mock Users
export const DEMO_USERS = [
  { id: 1, email: 'admin@ruralerp.com', mobile: '9876543210', password: '123456', role: 'admin', name: 'Cluster Admin', avatar: 'CA', cluster: 'Thanjavur Manufacturing Cluster', district: 'Thanjavur', state: 'Tamil Nadu', address: 'Cluster Bhavan, Thanjavur, Tamil Nadu' },
  { id: 2, email: 'artisan@ruralerp.com', mobile: '9876543211', password: '123456', role: 'artisan', name: 'Ravi Kumar', avatar: 'RK', business: 'Ravi Pottery Works', category: 'Pottery', cluster: 'Thanjavur Cluster', address: '14 Potter Street, Thanjavur, Tamil Nadu', language: 'ta' },
  { id: 3, email: 'buyer@ruralerp.com', mobile: '9876543212', password: '123456', role: 'buyer', name: 'Priya Sharma', avatar: 'PS', city: 'Chennai', address: '22 Anna Nagar, Chennai, Tamil Nadu' },
  { id: 4, email: 'supplier@ruralerp.com', mobile: '9876543213', password: '123456', role: 'supplier', name: 'Suresh Traders', avatar: 'ST', business: 'Suresh Raw Materials', category: 'Clay & Wood Supplier', address: 'Industrial Estate, Thanjavur, Tamil Nadu' },
];

export const PRODUCT_CATEGORIES = ['Pottery', 'Furniture', 'Handicrafts', 'Textiles', 'Home Decor', 'Other Products'];

// Mock Products
export const INITIAL_PRODUCTS = [
  { id: 1, name: 'Handcrafted Clay Pot', category: 'Pottery', price: 450, stock: 25, artisan: 'Ravi Kumar', artisanId: 2, image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80', description: 'Traditional Thanjavur clay pot, hand-painted with natural dyes.', rating: 4.5, reviews: 23, cluster: 'Thanjavur' },
  { id: 2, name: 'Wooden Elephant Sculpture', category: 'Handicrafts', price: 1200, stock: 10, artisan: 'Murugan Craft', artisanId: 2, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', description: 'Hand-carved teak wood elephant, traditional South Indian art.', rating: 4.8, reviews: 45, cluster: 'Thanjavur' },
  { id: 3, name: 'Silk Saree - Kanjivaram', category: 'Textiles', price: 8500, stock: 5, artisan: 'Lakshmi Weaves', artisanId: 2, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80', description: 'Pure Kanjivaram silk saree with traditional zari work.', rating: 4.9, reviews: 67, cluster: 'Kanchipuram' },
  { id: 4, name: 'Bamboo Furniture Set', category: 'Furniture', price: 6500, stock: 3, artisan: 'Green Craft Co.', artisanId: 2, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', description: 'Eco-friendly bamboo chair and table set, handmade.', rating: 4.3, reviews: 12, cluster: 'Coimbatore' },
  { id: 5, name: 'Terracotta Wall Art', category: 'Home Decor', price: 2200, stock: 15, artisan: 'Ravi Kumar', artisanId: 2, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80', description: 'Decorative terracotta wall panel with rural motifs.', rating: 4.6, reviews: 34, cluster: 'Thanjavur' },
  { id: 6, name: 'Brass Lamp (Kuthuvilakku)', category: 'Home Decor', price: 3500, stock: 8, artisan: 'Metal Arts', artisanId: 2, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80', description: 'Traditional brass oil lamp, handcrafted by skilled artisans.', rating: 4.7, reviews: 56, cluster: 'Thanjavur' },
  { id: 7, name: 'Coir Door Mat', category: 'Home Decor', price: 350, stock: 50, artisan: 'Coir Crafts', artisanId: 2, image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80', description: 'Natural coir doormat with traditional patterns.', rating: 4.2, reviews: 89, cluster: 'Pollachi' },
  { id: 8, name: 'Hand-painted Ceramic Vase', category: 'Pottery', price: 1800, stock: 12, artisan: 'Ravi Kumar', artisanId: 2, image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=400&q=80', description: 'Ceramic vase with hand-painted floral designs.', rating: 4.4, reviews: 28, cluster: 'Thanjavur' },
  { id: 9, name: 'Palm Leaf Woven Basket', category: 'Other Products', price: 550, stock: 30, artisan: 'Ravi Kumar', artisanId: 2, image: 'https://images.unsplash.com/photo-1590422749897-47036da0b0ff?w=400&q=80', description: 'Eco-friendly handwoven palm leaf storage basket from rural women self-help groups.', rating: 4.6, reviews: 19, cluster: 'Thanjavur' },
];

// Mock Orders
export const INITIAL_ORDERS = [
  { id: 'ORD-001', product: 'Handcrafted Clay Pot', buyer: 'Priya Sharma', buyerId: 3, artisan: 'Ravi Kumar', artisanId: 2, quantity: 2, amount: 900, status: 'Delivered', paymentStatus: 'Paid', paymentMethod: 'UPI', date: '2024-01-15', address: 'Chennai, Tamil Nadu', qcPassed: true },
  { id: 'ORD-002', product: 'Wooden Elephant Sculpture', buyer: 'Amit Patel', buyerId: 99, artisan: 'Murugan Craft', artisanId: 2, quantity: 1, amount: 1200, status: 'Shipped', paymentStatus: 'Paid', paymentMethod: 'Card', date: '2024-01-18', address: 'Mumbai, Maharashtra', qcPassed: true },
  { id: 'ORD-003', product: 'Silk Saree - Kanjivaram', buyer: 'Sunita Rao', buyerId: 98, artisan: 'Lakshmi Weaves', artisanId: 2, quantity: 1, amount: 8500, status: 'Quality Checked', paymentStatus: 'Paid', paymentMethod: 'UPI', date: '2024-01-20', address: 'Bangalore, Karnataka', qcPassed: true },
  { id: 'ORD-004', product: 'Terracotta Wall Art', buyer: 'Priya Sharma', buyerId: 3, artisan: 'Ravi Kumar', artisanId: 2, quantity: 1, amount: 2200, status: 'In Production', paymentStatus: 'Paid', paymentMethod: 'UPI', date: '2024-01-22', address: 'Chennai, Tamil Nadu', qcPassed: false },
  { id: 'ORD-005', product: 'Brass Lamp (Kuthuvilakku)', buyer: 'Rahul Verma', buyerId: 97, artisan: 'Metal Arts', artisanId: 2, quantity: 2, amount: 7000, status: 'Confirmed', paymentStatus: 'Pending', paymentMethod: 'COD', date: '2024-01-23', address: 'Delhi, NCR', qcPassed: false },
  { id: 'ORD-006', product: 'Coir Door Mat', buyer: 'Priya Sharma', buyerId: 3, artisan: 'Coir Crafts', artisanId: 2, quantity: 3, amount: 1050, status: 'Pending', paymentStatus: 'Paid', paymentMethod: 'UPI', date: '2024-01-24', address: 'Chennai, Tamil Nadu', qcPassed: false },
  { id: 'ORD-007', product: 'Hand-painted Ceramic Vase', buyer: 'Karthik M', buyerId: 96, artisan: 'Ravi Kumar', artisanId: 2, quantity: 1, amount: 1800, status: 'Pending', paymentStatus: 'Pending', paymentMethod: 'COD', date: '2024-01-25', address: 'Madurai, Tamil Nadu', qcPassed: false },
];

// Mock Inventory
export const INITIAL_INVENTORY = [
  { id: 1, material: 'Red Clay', quantity: 150, unit: 'kg', minStock: 50, supplier: 'Suresh Traders', lastUpdated: '2024-01-20', status: 'Good' },
  { id: 2, material: 'Teak Wood', quantity: 30, unit: 'pieces', minStock: 20, supplier: 'Wood World', lastUpdated: '2024-01-19', status: 'Low' },
  { id: 3, material: 'Natural Dyes', quantity: 8, unit: 'kg', minStock: 10, supplier: 'Color Craft', lastUpdated: '2024-01-18', status: 'Critical' },
  { id: 4, material: 'Brass Metal', quantity: 45, unit: 'kg', minStock: 20, supplier: 'Metal Hub', lastUpdated: '2024-01-21', status: 'Good' },
  { id: 5, material: 'Silk Thread', quantity: 25, unit: 'rolls', minStock: 15, supplier: 'Silk Traders', lastUpdated: '2024-01-20', status: 'Good' },
  { id: 6, material: 'Bamboo Sticks', quantity: 200, unit: 'pieces', minStock: 100, supplier: 'Green Bamboo', lastUpdated: '2024-01-22', status: 'Good' },
];

// Mock Artisans
export const MOCK_ARTISANS = [
  { id: 2, name: 'Ravi Kumar', category: 'Pottery', cluster: 'Thanjavur', products: 8, orders: 23, earnings: 48000, status: 'Active', joined: '2023-06-15', attendance: '94%' },
  { id: 102, name: 'Murugan Craft', category: 'Wood Carving', cluster: 'Thanjavur', products: 5, orders: 15, earnings: 32000, status: 'Active', joined: '2023-07-20', attendance: '91%' },
  { id: 103, name: 'Lakshmi Weaves', category: 'Textiles', cluster: 'Kanchipuram', products: 12, orders: 45, earnings: 95000, status: 'Active', joined: '2023-05-10', attendance: '96%' },
  { id: 104, name: 'Green Craft Co.', category: 'Furniture', cluster: 'Coimbatore', products: 6, orders: 8, earnings: 28000, status: 'Active', joined: '2023-08-01', attendance: '88%' },
  { id: 105, name: 'Metal Arts', category: 'Brass Work', cluster: 'Thanjavur', products: 9, orders: 31, earnings: 67000, status: 'Inactive', joined: '2023-04-15', attendance: '78%' },
];

// Mock Clusters
export const MOCK_CLUSTERS = [
  { id: 1, name: 'Thanjavur Pottery & Craft Cluster', district: 'Thanjavur', state: 'Tamil Nadu', artisans: 8, activeOrders: 64, monthlySales: 112000, lead: 'Cluster Admin', status: 'Active' },
  { id: 2, name: 'Kanchipuram Handloom Cluster', district: 'Kanchipuram', state: 'Tamil Nadu', artisans: 6, activeOrders: 52, monthlySales: 85000, lead: 'Meenakshi S', status: 'Active' },
  { id: 3, name: 'Coimbatore Bamboo & Wood Cluster', district: 'Coimbatore', state: 'Tamil Nadu', artisans: 4, activeOrders: 24, monthlySales: 31000, lead: 'Arjun V', status: 'Active' },
  { id: 4, name: 'Pollachi Coir Artisans Cluster', district: 'Coimbatore', state: 'Tamil Nadu', artisans: 2, activeOrders: 16, monthlySales: 17000, lead: 'Selvam K', status: 'Active' },
];

// Mock Suppliers
export const MOCK_MATERIALS = [
  { id: 1, name: 'Premium Red Clay', category: 'Clay', price: 45, unit: 'kg', available: 500, supplier: 'Suresh Traders', rating: 4.5 },
  { id: 2, name: 'Teak Wood Planks', category: 'Wood', price: 850, unit: 'piece', available: 80, supplier: 'Suresh Traders', rating: 4.3 },
  { id: 3, name: 'Natural Indigo Dye', category: 'Dyes', price: 320, unit: 'kg', available: 30, supplier: 'Suresh Traders', rating: 4.7 },
  { id: 4, name: 'Brass Sheets', category: 'Metal', price: 1200, unit: 'kg', available: 60, supplier: 'Suresh Traders', rating: 4.6 },
  { id: 5, name: 'Silk Yarn Bundle', category: 'Textiles', price: 2500, unit: 'roll', available: 40, supplier: 'Suresh Traders', rating: 4.8 },
];

export const INITIAL_SUPPLIER_POS = [
  { id: 'PO-001', from: 'Ravi Kumar', material: 'Red Clay', qty: '50 kg', amount: 2250, status: 'Delivered', paymentStatus: 'Paid', date: '2024-01-15' },
  { id: 'PO-002', from: 'Murugan Craft', material: 'Teak Wood', qty: '5 pieces', amount: 4250, status: 'In Transit', paymentStatus: 'Pending', date: '2024-01-18' },
  { id: 'PO-003', from: 'Metal Arts', material: 'Brass Sheets', qty: '10 kg', amount: 12000, status: 'Processing', paymentStatus: 'Paid', date: '2024-01-20' },
  { id: 'PO-004', from: 'Ravi Kumar', material: 'Natural Dyes', qty: '5 kg', amount: 1600, status: 'Pending', paymentStatus: 'Pending', date: '2024-01-22' },
];

// Mock Career Opportunities
export const MOCK_OPPORTUNITIES = [
  { id: 1, title: 'Wood Craft Exhibition 2024', type: 'Exhibition', org: 'Ministry of MSME', location: 'New Delhi', date: 'March 15-20, 2024', eligibility: 'Wood craft artisans with 2+ years experience', match: 95, description: 'National level wood craft exhibition with direct buyer connections and export opportunities.', stipend: 'Travel allowance + stall provided' },
  { id: 2, title: 'Advanced Wood Carving Training', type: 'Training', org: 'NSDC', location: 'Chennai', date: 'Feb 10-28, 2024', eligibility: 'Any artisan interested in wood carving', match: 88, description: '20-day intensive training program on advanced wood carving techniques by master craftsmen.', stipend: '₹500/day stipend' },
  { id: 3, title: 'Artisan Development Scheme', type: 'Government Scheme', org: 'Tamil Nadu Govt.', location: 'Online + Field', date: 'Ongoing', eligibility: 'Rural artisans in Tamil Nadu', match: 92, description: 'Financial assistance up to ₹2 lakhs for equipment purchase and skill development.', stipend: 'Up to ₹2,00,000 grant' },
  { id: 4, title: 'Handicraft Export Program', type: 'Export Opportunity', org: 'EPCH', location: 'Multiple Cities', date: 'April 2024', eligibility: 'Artisans with export-quality products', match: 75, description: 'Connect with international buyers and export your handicrafts globally.', stipend: 'Commission based' },
  { id: 5, title: 'Digital Marketing for Artisans', type: 'Training', org: 'Google + NSDC', location: 'Online', date: 'Ongoing', eligibility: 'All artisans', match: 85, description: 'Learn digital marketing, social media, and e-commerce to sell products online.', stipend: 'Free certification' },
  { id: 6, title: 'PM Vishwakarma Toolkit Grant', type: 'Government Scheme', org: 'Ministry of Skill Development', location: 'All Districts', date: 'Ongoing', eligibility: 'Registered traditional artisans & craftspeople', match: 94, description: 'Up to ₹15,000 toolkit incentive plus collateral-free credit support at subsidized interest.', stipend: '₹15,000 toolkit + credit' },
];

// Mock External Alerts (Simulated Data)
export const MOCK_ALERTS = [
  { id: 1, type: 'price', severity: 'high', title: 'Wood Price Surge (+25%)', message: 'Teak wood prices increased by 25% due to regional supply shortage. Consider bamboo alternatives or adjust product pricing.', recommendation: 'Lock supplier rates early or switch 20% of catalog to seasoned mango wood.', time: '2 hours ago', icon: 'TrendingUp' },
  { id: 2, type: 'demand', severity: 'medium', title: 'Pongal Festival Demand Surge', message: 'Pottery, terracotta, and brass lamp demand is expected to increase 3x in the next 2 weeks.', recommendation: 'Increase clay pot & Kuthuvilakku batch output by 40% ahead of festival week.', time: '5 hours ago', icon: 'ShoppingBag' },
  { id: 3, type: 'weather', severity: 'high', title: 'Rain Alert - Thanjavur Cluster', message: 'Heavy rain expected in 2 days across Thanjavur & Nagapattinam districts.', recommendation: 'Adjust outdoor clay drying schedules immediately and move greenware to covered kilns.', time: '1 hour ago', icon: 'CloudRain' },
  { id: 4, type: 'opportunity', severity: 'low', title: 'International Export Inquiry', message: '3 international buyers from Germany interested in Kanjivaram silk sarees and terracotta decor.', recommendation: 'Upload high-resolution catalog photos and verify export packaging compliance.', time: '1 day ago', icon: 'Globe' },
  { id: 5, type: 'price', severity: 'medium', title: 'Silk Thread Price Drop (-12%)', message: 'Mulberry silk thread prices dropped by 12% in Kanchipuram mandi.', recommendation: 'Good window to procure 2 months of raw yarn inventory.', time: '3 hours ago', icon: 'TrendingDown' },
];

export const WEATHER_FORECAST = [
  { day: 'Today', temp: '31°C', condition: 'Partly Cloudy', rainChance: 15, dryingSafe: true },
  { day: 'Tomorrow', temp: '29°C', condition: 'Cloudy', rainChance: 45, dryingSafe: true },
  { day: 'Day 3', temp: '25°C', condition: 'Heavy Rain', rainChance: 85, dryingSafe: false },
  { day: 'Day 4', temp: '26°C', condition: 'Light Showers', rainChance: 65, dryingSafe: false },
  { day: 'Day 5', temp: '30°C', condition: 'Sunny', rainChance: 10, dryingSafe: true },
];

export const MATERIAL_PRICE_TRENDS = [
  { month: 'Oct', wood: 680, clay: 40, brass: 1100, silk: 2800 },
  { month: 'Nov', wood: 700, clay: 42, brass: 1120, silk: 2850 },
  { month: 'Dec', wood: 720, clay: 44, brass: 1180, silk: 2750 },
  { month: 'Jan', wood: 850, clay: 45, brass: 1200, silk: 2500 },
];

// Initial Attendance Records
export const INITIAL_ATTENDANCE = [
  { id: 1, artisanId: 2, artisan: 'Ravi Kumar', cluster: 'Thanjavur', date: '2024-01-24', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'Present', shift: 'Morning Kiln Batch' },
  { id: 2, artisanId: 2, artisan: 'Ravi Kumar', cluster: 'Thanjavur', date: '2024-01-23', checkIn: '09:00 AM', checkOut: '05:45 PM', status: 'Present', shift: 'Glazing & Painting' },
  { id: 3, artisanId: 102, artisan: 'Murugan Craft', cluster: 'Thanjavur', date: '2024-01-24', checkIn: '09:10 AM', checkOut: '05:15 PM', status: 'Present', shift: 'Wood Carving' },
  { id: 4, artisanId: 103, artisan: 'Lakshmi Weaves', cluster: 'Kanchipuram', date: '2024-01-24', checkIn: '08:30 AM', checkOut: '06:00 PM', status: 'Present', shift: 'Loom Weaving' },
];

// Sales chart data
export const SALES_DATA = [
  { month: 'Aug', sales: 32000, orders: 18 },
  { month: 'Sep', sales: 45000, orders: 24 },
  { month: 'Oct', sales: 38000, orders: 21 },
  { month: 'Nov', sales: 62000, orders: 35 },
  { month: 'Dec', sales: 89000, orders: 52 },
  { month: 'Jan', sales: 75000, orders: 41 },
];

export const CATEGORY_DATA = [
  { name: 'Pottery', value: 35, color: '#9333ea' },
  { name: 'Textiles', value: 28, color: '#3b82f6' },
  { name: 'Handicrafts', value: 20, color: '#10b981' },
  { name: 'Furniture', value: 10, color: '#f59e0b' },
  { name: 'Home Decor', value: 7, color: '#ef4444' },
];

export const ORDER_STATUS_FLOW = ['Pending', 'Confirmed', 'In Production', 'Quality Checked', 'Shipped', 'Delivered'];

export const QUALITY_CHECKLIST_ITEMS = [
  'Dimensions & weight match product specification',
  'Surface finish free from cracks, splinters, or blemishes',
  'Natural dyes / polish cured and colorfast',
  'Protective eco-friendly packaging verified for transit',
];
