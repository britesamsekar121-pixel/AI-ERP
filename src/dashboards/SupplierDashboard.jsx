import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import SupplierOverview from './supplier/SupplierOverview';
import MaterialCatalog from './supplier/MaterialCatalog';
import SupplierOrders from './supplier/SupplierOrders';
import { useApp } from '../context/AppContext';
import { Toast } from '../components/UI';

const links = [
  { to: '/supplier', icon: LayoutDashboard, label: 'Overview' },
  { to: '/supplier/materials', icon: Package, label: 'Material Catalog' },
  { to: '/supplier/orders', icon: ShoppingCart, label: 'Purchase Orders' },
  { to: '/supplier/payments', icon: CreditCard, label: 'Payments' },
];

export default function SupplierDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentLink = links.find(l => l.to === location.pathname);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} role="supplier" />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuToggle={() => setSidebarOpen(true)} title={currentLink ? `Supplier · ${currentLink.label}` : 'Supplier Dashboard'} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route index element={<SupplierOverview />} />
            <Route path="materials" element={<MaterialCatalog />} />
            <Route path="orders" element={<SupplierOrders />} />
            <Route path="payments" element={<SupplierPayments />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function SupplierPayments() {
  const { purchaseOrders, setPurchaseOrders } = useApp();
  const [toast, setToast] = useState(null);

  const paid = purchaseOrders.filter(p => p.paymentStatus === 'Paid').reduce((s, p) => s + p.amount, 0) + 170750;
  const pending = purchaseOrders.filter(p => p.paymentStatus !== 'Paid').reduce((s, p) => s + p.amount, 0);

  const markPaid = (id) => {
    setPurchaseOrders(prev => prev.map(p => (p.id === id ? { ...p, paymentStatus: 'Paid' } : p)));
    setToast({ msg: `Payment confirmed for ${id}`, type: 'success' });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Supplier Payment Status</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Received', value: `₹${paid.toLocaleString('en-IN')}`, color: 'text-green-600' },
          { label: 'Pending Receivables', value: `₹${pending.toLocaleString('en-IN')}`, color: 'text-orange-600' },
          { label: 'This Month', value: '₹45,000', color: 'text-purple-600' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">Supply Payment History</h3>
        <div className="space-y-3">
          {purchaseOrders.map(p => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{p.id} - {p.from}</p>
                <p className="text-xs text-gray-400">{p.material} ({p.qty}) · {p.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-gray-800">₹{p.amount.toLocaleString()}</p>
                  <span className={`badge ${p.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {p.paymentStatus || 'Pending'}
                  </span>
                </div>
                {p.paymentStatus !== 'Paid' && (
                  <button onClick={() => markPaid(p.id)} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 font-medium">
                    Confirm Paid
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
