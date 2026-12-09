import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, Heart, Package, User } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Marketplace from '../modules/Marketplace/Marketplace';
import CartPage from '../modules/Marketplace/CartPage';
import BuyerOrders from './buyer/BuyerOrders';
import BuyerProfile from './buyer/BuyerProfile';
import WishlistPage from './buyer/WishlistPage';
import { useApp } from '../context/AppContext';

export default function BuyerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { cart, wishlist } = useApp();
  const location = useLocation();

  const links = [
    { to: '/buyer', icon: ShoppingBag, label: 'Marketplace' },
    { to: '/buyer/cart', icon: ShoppingCart, label: 'My Cart', badge: cart.reduce((s, i) => s + i.qty, 0) || null },
    { to: '/buyer/wishlist', icon: Heart, label: 'Wishlist', badge: wishlist.length || null },
    { to: '/buyer/orders', icon: Package, label: 'My Orders' },
    { to: '/buyer/profile', icon: User, label: 'Profile' },
  ];

  const currentLink = links.find(l => l.to === location.pathname);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} role="buyer" />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuToggle={() => setSidebarOpen(true)} title={currentLink ? `Buyer · ${currentLink.label}` : 'Marketplace'} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route index element={<Marketplace />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="orders" element={<BuyerOrders />} />
            <Route path="profile" element={<BuyerProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
