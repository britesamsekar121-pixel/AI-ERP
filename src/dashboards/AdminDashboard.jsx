import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, Package, BarChart3, Bell, CreditCard, Hammer } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import AdminOverview from './admin/AdminOverview';
import ArtisanManagement from './admin/ArtisanManagement';
import OrdersManagement from './admin/OrdersManagement';
import InventoryOverview from './admin/InventoryOverview';
import ReportsAnalytics from './admin/ReportsAnalytics';
import ProductionQualityOverview from './admin/ProductionQualityOverview';
import ExternalAlerts from '../modules/ExternalAlerts/ExternalAlerts';
import { useApp } from '../context/AppContext';
import { Toast } from '../components/UI';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/artisans', icon: Users, label: 'Users & Clusters' },
  { to: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
  { to: '/admin/production', icon: Hammer, label: 'Production, QC & Attendance' },
  { to: '/admin/inventory', icon: Package, label: 'Inventory' },
  { to: '/admin/reports', icon: BarChart3, label: 'Reports & Analytics' },
  { to: '/admin/alerts', icon: Bell, label: 'External Alerts' },
  { to: '/admin/payments', icon: CreditCard, label: 'Payments' },
];

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentLink = links.find(l => l.to === location.pathname);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} role="admin" />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuToggle={() => setSidebarOpen(true)} title={currentLink ? `Admin · ${currentLink.label}` : 'Cluster Admin Dashboard'} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route index element={<AdminOverview />} />
            <Route path="artisans" element={<ArtisanManagement />} />
            <Route path="orders" element={<OrdersManagement />} />
            <Route path="production" element={<ProductionQualityOverview />} />
            <Route path="inventory" element={<InventoryOverview />} />
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="alerts" element={<ExternalAlerts />} />
            <Route path="payments" element={<PaymentsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function PaymentsPage() {
  const { orders, settleOrderPayment } = useApp();
  const [toast, setToast] = useState(null);

  const paidTotal = orders.filter(o => o.paymentStatus === 'Paid').reduce((s, o) => s + o.amount, 0) + 229600;
  const pendingTotal = orders.filter(o => o.paymentStatus !== 'Paid').reduce((s, o) => s + o.amount, 0);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Payments & Settlements</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Received', value: `₹${paidTotal.toLocaleString('en-IN')}`, color: 'text-green-600' },
          { label: 'Pending Settlement', value: `₹${pendingTotal.toLocaleString('en-IN')}`, color: 'text-orange-600' },
          { label: 'This Month', value: '₹75,000', color: 'text-purple-600' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">Order Payment Transactions</h3>
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{o.id} — {o.buyer} → {o.artisan}</p>
                <p className="text-xs text-gray-400">{o.product} · Method: {o.paymentMethod || 'UPI'} · {o.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-gray-800">₹{o.amount.toLocaleString()}</p>
                  <span className={`badge ${o.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {o.paymentStatus || 'Paid'}
                  </span>
                </div>
                {o.paymentStatus !== 'Paid' && (
                  <button
                    onClick={() => {
                      settleOrderPayment(o.id);
                      setToast({ msg: `Payment marked Paid for ${o.id}`, type: 'success' });
                    }}
                    className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 font-medium"
                  >
                    Mark Paid
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
