import { useState } from 'react';
import { StatCard, Toast } from '../../components/UI';
import { Package, ShoppingCart, TrendingUp, Star, Edit3, Save } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

const supplyData = [
  { month: 'Aug', value: 28000 },
  { month: 'Sep', value: 35000 },
  { month: 'Oct', value: 42000 },
  { month: 'Nov', value: 38000 },
  { month: 'Dec', value: 55000 },
  { month: 'Jan', value: 45000 },
];

export default function SupplierOverview() {
  const { materials, purchaseOrders } = useApp();
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    business: user?.business || 'Suresh Raw Materials',
    category: user?.category || 'Clay & Wood Supplier',
    address: user?.address || 'Industrial Estate, Thanjavur, Tamil Nadu',
  });
  const [toast, setToast] = useState(null);

  const activePOs = purchaseOrders.filter(p => p.status !== 'Delivered').length;
  const totalRevenue = purchaseOrders.reduce((s, p) => s + p.amount, 0) + 24900;

  const saveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    setEditing(false);
    setToast({ msg: 'Supplier profile updated!', type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Materials Listed" value={materials.length} color="text-orange-600" bg="bg-orange-100" />
        <StatCard icon={ShoppingCart} label="Active Purchase Orders" value={activePOs} color="text-blue-600" bg="bg-blue-100" />
        <StatCard icon={TrendingUp} label="Monthly Revenue" value={`₹${(totalRevenue / 1000).toFixed(1)}K`} color="text-green-600" bg="bg-green-100" trend="+15% vs last month" />
        <StatCard icon={Star} label="Rating" value="4.6/5" color="text-yellow-600" bg="bg-yellow-100" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Supply Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={supplyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="value" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Supplier Profile</h3>
            <button onClick={() => setEditing(!editing)} className="text-xs text-orange-600 font-semibold flex items-center gap-1 hover:underline">
              <Edit3 size={13} /> {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>
          {editing ? (
            <form onSubmit={saveProfile} className="space-y-3">
              <input className="input-field" value={profileForm.business} onChange={e => setProfileForm({ ...profileForm, business: e.target.value })} placeholder="Business Name" />
              <input className="input-field" value={profileForm.category} onChange={e => setProfileForm({ ...profileForm, category: e.target.value })} placeholder="Category" />
              <input className="input-field" value={profileForm.address} onChange={e => setProfileForm({ ...profileForm, address: e.target.value })} placeholder="Address" />
              <button type="submit" className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5"><Save size={14} /> Save</button>
            </form>
          ) : (
            <div className="space-y-3">
              {[
                ['Contact Person', user?.name || 'Suresh Traders'],
                ['Business', user?.business || 'Suresh Raw Materials'],
                ['Category', user?.category || 'Clay & Wood Supplier'],
                ['Location', user?.address || 'Thanjavur, Tamil Nadu'],
                ['Total Clients', '12 Artisans'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-500">{k}</span>
                  <span className="text-sm font-medium text-gray-800">{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
