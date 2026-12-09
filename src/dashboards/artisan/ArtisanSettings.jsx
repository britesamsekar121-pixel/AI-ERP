import { useState } from 'react';
import { Settings, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Toast } from '../../components/UI';

export default function ArtisanSettings() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    business: user?.business || '',
    category: user?.category || 'Pottery',
    cluster: user?.cluster || '',
    mobile: user?.mobile || '',
    address: user?.address || '',
    language: user?.language || 'ta',
  });
  const [toast, setToast] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setToast({ msg: 'Name cannot be empty', type: 'error' });
      return;
    }
    updateProfile(form);
    setToast({ msg: 'Artisan settings saved!', type: 'success' });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <Settings size={22} className="text-purple-600" /> Workshop & Profile Settings
      </h2>
      <form onSubmit={handleSave} className="card space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business / Workshop</label>
            <input className="input-field" value={form.business} onChange={e => setForm({ ...form, business: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Craft Category</label>
            <input className="input-field" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cluster</label>
            <input className="input-field" value={form.cluster} onChange={e => setForm({ ...form, cluster: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
            <input className="input-field" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Voice Language</label>
            <select className="input-field" value={form.language} onChange={e => setForm({ ...form, language: e.target.value })}>
              <option value="en">English</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="hi">Hindi (हिंदी)</option>
              <option value="te">Telugu (తెలుగు)</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Workshop Address</label>
          <textarea className="input-field resize-none" rows={3} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        </div>
        <button type="submit" className="btn-primary flex items-center gap-2">
          <Save size={16} /> Save Settings
        </button>
      </form>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
