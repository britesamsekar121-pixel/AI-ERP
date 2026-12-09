import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Eye, Package } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Modal, Toast, EmptyState } from '../../components/UI';
import { PRODUCT_CATEGORIES } from '../../data/mockData';

const EMPTY_FORM = { name: '', category: '', price: '', stock: '', description: '', image: '' };

export default function ProductManagement() {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const { user } = useAuth();
  const myProducts = products.filter(p => p.artisanId === user?.id || p.artisan === user?.name);

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const filtered = myProducts.filter(p => {
    const ms = p.name.toLowerCase().includes(search.toLowerCase());
    const mc = catFilter === 'All' || p.category === catFilter;
    return ms && mc;
  });

  const openAdd = () => { setForm(EMPTY_FORM); setEditItem(null); setErrors({}); setModal(true); };
  const openEdit = (p) => {
    setForm({
      name: p.name,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
      description: p.description,
      image: p.image || '',
    });
    setEditItem(p);
    setErrors({});
    setModal(true);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Product name is required';
    if (!form.category) e.category = 'Category is required';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Valid price is required';
    if (form.stock === '' || isNaN(form.stock) || Number(form.stock) < 0) e.stock = 'Valid stock quantity is required';
    if (!form.description.trim()) e.description = 'Description is required';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const data = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image.trim() || 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80',
    };
    if (editItem) {
      updateProduct(editItem.id, data);
      setToast({ msg: 'Product updated successfully!', type: 'success' });
    } else {
      addProduct(data, user);
      setToast({ msg: 'Product added and published to Marketplace!', type: 'success' });
    }
    setModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      deleteProduct(id);
      setToast({ msg: 'Product deleted', type: 'info' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">My Products ({myProducts.length})</h2>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={18} /> Add Product</button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input-field pl-9 w-48" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...PRODUCT_CATEGORIES].map(c => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${catFilter === c ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No products found"
          desc="Add your handmade product to showcase it on the RuralERP Marketplace"
          action={<button onClick={openAdd} className="btn-primary">Add Product</button>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="card p-0 overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover cursor-pointer"
                onClick={() => setViewItem(p)}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
              />
              <div className="p-4">
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{p.category}</span>
                <h3 className="font-semibold text-gray-800 mt-2 text-sm">{p.name}</h3>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="text-lg font-bold text-purple-700">₹{p.price.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">Stock: {p.stock}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setViewItem(p)} title="View" className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><Eye size={15} /></button>
                    <button onClick={() => openEdit(p)} title="Edit" className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={15} /></button>
                    <button onClick={() => handleDelete(p.id)} title="Delete" className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={editItem ? 'Edit Product' : 'Add New Product'}>
        <div className="space-y-4">
          {[
            { name: 'name', label: 'Product Name', type: 'text', placeholder: 'e.g. Handcrafted Clay Pot' },
            { name: 'price', label: 'Price (₹)', type: 'number', placeholder: 'e.g. 450' },
            { name: 'stock', label: 'Stock Quantity', type: 'number', placeholder: 'e.g. 25' },
            { name: 'image', label: 'Image URL (Cloudinary / HTTPS optional)', type: 'text', placeholder: 'https://...' },
          ].map(f => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
              <input className="input-field" type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />
              {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="input-field" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select category</option>
              {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Product description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={handleSave} className="btn-primary flex-1">{editItem ? 'Update' : 'Add Product'}</button>
          </div>
        </div>
      </Modal>

      {/* View Product Modal */}
      <Modal open={!!viewItem} onClose={() => setViewItem(null)} title={viewItem?.name || 'Product Details'}>
        {viewItem && (
          <div className="space-y-4">
            <img
              src={viewItem.image}
              alt={viewItem.name}
              className="w-full h-52 object-cover rounded-xl"
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
            />
            <div className="flex items-center justify-between">
              <span className="badge bg-purple-100 text-purple-700">{viewItem.category}</span>
              <span className="text-xl font-bold text-purple-700">₹{viewItem.price.toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-600">{viewItem.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm bg-gray-50 p-3 rounded-xl">
              <div><span className="text-gray-400">Stock:</span> <strong>{viewItem.stock} units</strong></div>
              <div><span className="text-gray-400">Cluster:</span> <strong>{viewItem.cluster}</strong></div>
            </div>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
