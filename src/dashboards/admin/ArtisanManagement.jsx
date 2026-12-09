import { useState } from 'react';
import { Search, Edit2, Eye, Plus, MapPin, Users } from 'lucide-react';
import { Badge, Modal, Toast } from '../../components/UI';
import { MOCK_CLUSTERS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export default function ArtisanManagement() {
  const { artisans, setArtisans } = useApp();
  const { users } = useAuth();
  const [tab, setTab] = useState('artisans');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [newArtisan, setNewArtisan] = useState({ name: '', category: 'Pottery', cluster: 'Thanjavur' });
  const [toast, setToast] = useState(null);

  const filteredArtisans = artisans.filter(
    a =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase()) ||
      a.cluster.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddArtisan = (e) => {
    e.preventDefault();
    if (!newArtisan.name.trim()) {
      setToast({ msg: 'Artisan name is required', type: 'error' });
      return;
    }
    setArtisans(prev => [
      {
        id: Date.now(),
        ...newArtisan,
        products: 0,
        orders: 0,
        earnings: 0,
        status: 'Active',
        joined: new Date().toISOString().split('T')[0],
        attendance: '100%',
      },
      ...prev,
    ]);
    setNewArtisan({ name: '', category: 'Pottery', cluster: 'Thanjavur' });
    setAddModal(false);
    setToast({ msg: 'Artisan added to cluster!', type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Users & Cluster Management</h2>
        <div className="flex gap-3 flex-wrap">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input-field pl-9 w-56" placeholder="Search artisans or clusters..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {tab === 'artisans' && (
            <button onClick={() => setAddModal(true)} className="btn-primary flex items-center gap-2 text-sm">
              <Plus size={16} /> Add Artisan
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {[
          { id: 'artisans', label: `Artisans (${artisans.length})` },
          { id: 'clusters', label: `Clusters (${MOCK_CLUSTERS.length})` },
          { id: 'users', label: `Platform Users (${users.length})` },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'artisans' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Artisan', 'Category', 'Cluster', 'Products', 'Orders', 'Earnings', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredArtisans.map(a => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center text-xs font-bold">{a.name[0]}</div>
                      <div><p className="font-medium text-gray-800">{a.name}</p><p className="text-xs text-gray-400">Joined {a.joined}</p></div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-gray-600">{a.category}</td>
                  <td className="py-3 px-3 text-gray-600">{a.cluster}</td>
                  <td className="py-3 px-3 text-gray-600">{a.products}</td>
                  <td className="py-3 px-3 text-gray-600">{a.orders}</td>
                  <td className="py-3 px-3 font-semibold text-gray-800">₹{a.earnings.toLocaleString()}</td>
                  <td className="py-3 px-3"><Badge status={a.status} /></td>
                  <td className="py-3 px-3">
                    <div className="flex gap-1">
                      <button onClick={() => setSelected(a)} title="View Details" className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={15} /></button>
                      <button
                        onClick={() => {
                          setArtisans(prev => prev.map(x => (x.id === a.id ? { ...x, status: x.status === 'Active' ? 'Inactive' : 'Active' } : x)));
                          setToast({ msg: `${a.name} status updated`, type: 'info' });
                        }}
                        title="Toggle Active Status"
                        className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-lg"
                      >
                        <Edit2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'clusters' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {MOCK_CLUSTERS.map(c => (
            <div key={c.id} className="card space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-800">{c.name}</h3>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><MapPin size={12} /> {c.district}, {c.state}</p>
                </div>
                <Badge status={c.status} />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center bg-gray-50 p-3 rounded-xl">
                <div><p className="text-xs text-gray-400">Artisans</p><p className="font-bold text-gray-800">{c.artisans}</p></div>
                <div><p className="text-xs text-gray-400">Orders</p><p className="font-bold text-blue-600">{c.activeOrders}</p></div>
                <div><p className="text-xs text-gray-400">Sales</p><p className="font-bold text-green-600">₹{(c.monthlySales / 1000).toFixed(0)}K</p></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1"><Users size={12} /> Cluster Lead: <strong>{c.lead}</strong></p>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Name', 'Email', 'Mobile', 'Role', 'Cluster / City'].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-800">{u.name}</td>
                  <td className="py-3 px-3 text-gray-600">{u.email}</td>
                  <td className="py-3 px-3 text-gray-600">{u.mobile || '—'}</td>
                  <td className="py-3 px-3"><span className="badge bg-purple-100 text-purple-700 capitalize">{u.role}</span></td>
                  <td className="py-3 px-3 text-gray-600">{u.cluster || u.city || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Artisan Details">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center text-2xl font-bold">{selected.name[0]}</div>
              <div><h3 className="text-xl font-bold text-gray-800">{selected.name}</h3><p className="text-gray-500">{selected.category} · {selected.cluster}</p></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['Products', selected.products], ['Orders', selected.orders], ['Earnings', `₹${selected.earnings.toLocaleString()}`], ['Attendance', selected.attendance || '94%'], ['Status', selected.status]].map(([k, v]) => (
                <div key={k} className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-500">{k}</p><p className="font-semibold text-gray-800 mt-0.5">{v}</p></div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addModal} onClose={() => setAddModal(false)} title="Add Artisan to Cluster">
        <form onSubmit={handleAddArtisan} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Artisan Name</label>
            <input className="input-field" placeholder="e.g. Karthik Crafts" value={newArtisan.name} onChange={e => setNewArtisan({ ...newArtisan, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input className="input-field" value={newArtisan.category} onChange={e => setNewArtisan({ ...newArtisan, category: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cluster</label>
            <input className="input-field" value={newArtisan.cluster} onChange={e => setNewArtisan({ ...newArtisan, cluster: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setAddModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1">Add Artisan</button>
          </div>
        </form>
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
