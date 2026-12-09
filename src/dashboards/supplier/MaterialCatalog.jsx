import { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Modal, Toast } from '../../components/UI';

export default function MaterialCatalog() {
  const { materials, setMaterials } = useApp();
  const { user } = useAuth();
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', price: '', unit: '', available: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const openAdd = () => {
    setForm({ name: '', category: '', price: '', unit: 'kg', available: '' });
    setEditItem(null);
    setErrors({});
    setModal(true);
  };

  const openEdit = (m) => {
    setForm({ name: m.name, category: m.category, price: String(m.price), unit: m.unit, available: String(m.available) });
    setEditItem(m);
    setErrors({});
    setModal(true);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Material name is required';
    if (!form.category.trim()) e.category = 'Category is required';
    if (!form.price || Number(form.price) <= 0) e.price = 'Valid price is required';
    if (!form.unit.trim()) e.unit = 'Unit is required';
    if (form.available === '' || Number(form.available) < 0) e.available = 'Valid availability required';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const data = { ...form, price: Number(form.price), available: Number(form.available) };
    if (editItem) {
      setMaterials(prev => prev.map(m => (m.id === editItem.id ? { ...m, ...data } : m)));
      setToast({ msg: 'Material updated!', type: 'success' });
    } else {
      setMaterials(prev => [{ ...data, id: Date.now(), supplier: user?.name || 'Suresh Traders', rating: 4.5 }, ...prev]);
      setToast({ msg: 'Material added to catalog!', type: 'success' });
    }
    setModal(false);
  };

  const handleDelete = (id) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    setToast({ msg: 'Material removed', type: 'info' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Raw Material Catalog ({materials.length})</h2>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={18} /> Add Material</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {materials.map(m => (
          <div key={m.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-800">{m.name}</h3>
                <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">{m.category}</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(m)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={14} /></button>
                <button onClick={() => handleDelete(m.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-500">Price</span><span className="font-bold text-orange-600">₹{m.price}/{m.unit}</span></div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Availability</span>
                <span className={`font-medium ${m.available < 40 ? 'text-red-600' : 'text-green-700'}`}>
                  {m.available} {m.unit} {m.available < 40 ? '(Low)' : '(In Stock)'}
                </span>
              </div>
              <div className="flex justify-between text-sm"><span className="text-gray-500">Rating</span><span className="font-medium text-yellow-600">★ {m.rating}</span></div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editItem ? 'Edit Material' : 'Add Material'}>
        <div className="space-y-4">
          {[
            { name: 'name', label: 'Material Name', placeholder: 'e.g. Premium Red Clay', type: 'text' },
            { name: 'category', label: 'Category', placeholder: 'e.g. Clay, Wood, Metal, Dyes', type: 'text' },
            { name: 'price', label: 'Price (₹)', placeholder: 'e.g. 45', type: 'number' },
            { name: 'unit', label: 'Unit', placeholder: 'e.g. kg, piece, roll', type: 'text' },
            { name: 'available', label: 'Available Quantity', placeholder: 'e.g. 500', type: 'number' },
          ].map(f => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
              <input
                className="input-field"
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.name]}
                onChange={e => setForm({ ...form, [f.name]: e.target.value })}
              />
              {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={handleSave} className="btn-primary flex-1">{editItem ? 'Update' : 'Add'}</button>
          </div>
        </div>
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
