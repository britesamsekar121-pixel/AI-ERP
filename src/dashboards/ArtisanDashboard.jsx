import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Mic,
  Briefcase,
  ShoppingBag,
  Settings,
  CheckSquare,
  Star,
  Hammer,
  Boxes,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import ArtisanOverview from './artisan/ArtisanOverview';
import ProductManagement from './artisan/ProductManagement';
import ArtisanOrders from './artisan/ArtisanOrders';
import ArtisanInventory from './artisan/ArtisanInventory';
import ArtisanProductionQC from './artisan/ArtisanProductionQC';
import ArtisanAttendance from './artisan/ArtisanAttendance';
import ArtisanSettings from './artisan/ArtisanSettings';
import VoiceAssistant from '../modules/VoiceAssistant/VoiceAssistant';
import CareerOpportunities from '../modules/Career/CareerOpportunities';
import AdStudio from '../modules/Advertisement/AdStudio';
import ExternalAlerts from '../modules/ExternalAlerts/ExternalAlerts';
import Marketplace from '../modules/Marketplace/Marketplace';

const links = [
  { to: '/artisan', icon: LayoutDashboard, label: 'Overview' },
  { to: '/artisan/orders', icon: ShoppingCart, label: 'My Orders' },
  { to: '/artisan/products', icon: Package, label: 'My Products' },
  { to: '/artisan/inventory', icon: Boxes, label: 'Inventory' },
  { to: '/artisan/production', icon: Hammer, label: 'Production & QC' },
  { to: '/artisan/attendance', icon: CheckSquare, label: 'Attendance' },
  { to: '/artisan/advertisement', icon: Star, label: 'AI Advertisement' },
  { to: '/artisan/career', icon: Briefcase, label: 'Career Opportunities' },
  { to: '/artisan/voice', icon: Mic, label: 'Voice Assistant' },
  { to: '/artisan/alerts', icon: BarChart3, label: 'Market Alerts' },
  { to: '/artisan/marketplace', icon: ShoppingBag, label: 'Marketplace' },
  { to: '/artisan/settings', icon: Settings, label: 'Settings' },
];

export default function ArtisanDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentLink = links.find(l => l.to === location.pathname);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} role="artisan" />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuToggle={() => setSidebarOpen(true)} title={currentLink ? `Artisan · ${currentLink.label}` : 'Artisan Dashboard'} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route index element={<ArtisanOverview />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="orders" element={<ArtisanOrders />} />
            <Route path="inventory" element={<ArtisanInventory />} />
            <Route path="production" element={<ArtisanProductionQC />} />
            <Route path="attendance" element={<ArtisanAttendance />} />
            <Route path="advertisement" element={<AdStudio />} />
            <Route path="career" element={<CareerOpportunities />} />
            <Route path="voice" element={<VoiceAssistant />} />
            <Route path="alerts" element={<ExternalAlerts />} />
            <Route path="marketplace" element={<Marketplace />} />
            <Route path="settings" element={<ArtisanSettings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
