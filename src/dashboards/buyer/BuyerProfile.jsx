import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { User, MapPin, Phone, Mail, Save } from 'lucide-react';
import { Toast } from '../../components/UI';

export default function BuyerProfile() {
  const { user, updateProfile } = useAuth();
  const { orders, wishlist } = useApp();
  const myOrders = orders.filter(o => o.buyerId === user?.id || o.buyer === user?.name);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '+91 98765 43212',
    city: user?.city || 'Chennai',
    address: user?.address || '22 Anna Nagar, Chennai, Tamil Nadu',
  });
  const [toast, setToast] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    setToast({ msg: 'Profile updated successfully!', type: 'success' });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">My Profile</h2>
        <button onClick={() => setEditing(!editing)} className="btn-secondary text-sm py-2 px-4">
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="card">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold">
            {user?.avatar || 'B'}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
            <p className="text-gray-500 capitalize">{user?.role} Account</p>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Full Name</label>
                <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Mobile Number</label>
                <input className="input-field" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">City</label>
                <input className="input-field" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Delivery Address</label>
              <textarea className="input-field resize-none" rows={2} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary flex items-center gap-2 text-sm">
              <Save size={16} /> Save Profile
            </button>
          </form>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Mail, label: 'Email', value: user?.email },
              { icon: Phone, label: 'Mobile', value: user?.mobile || '+91 98765 43212' },
              { icon: MapPin, label: 'City & Address', value: `${user?.city || 'Chennai'} · ${user?.address || ''}` },
              { icon: User, label: 'Member Since', value: user?.joined || 'January 2024' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Icon size={18} className="text-blue-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-sm font-medium text-gray-800 truncate">{value}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Orders', value: myOrders.length, color: 'text-blue-600' },
          { label: 'Wishlist Items', value: wishlist.length, color: 'text-red-500' },
          { label: 'Total Spent', value: `₹${myOrders.reduce((s, o) => s + o.amount, 0).toLocaleString()}`, color: 'text-green-600' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
