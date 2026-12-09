import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge, Toast } from '../../components/UI';
import { AlertTriangle, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ArtisanInventory() {
  const { inventory, setInventory, setPurchaseOrders, addNotification } = useApp();
  const { user } = useAuth();
  const [toast, setToast] = useState(null);

  const adjustStock = (id, delta) => {
    setInventory(prev =>
      prev.map(i => {
        if (i.id !== id) return i;
        const nextQty = Math.max(0, i.quantity + delta);
        return {
          ...i,
          quantity: nextQty,
          lastUpdated: new Date().toISOString().split('T')[0],
          status: nextQty <= 0 ? 'Critical' : nextQty < i.minStock ? 'Low' : 'Good',
        };
      })
    );
  };

  const requestRestock = (item) => {
    const newPO = {
      id: `PO-${Math.floor(100 + Math.random() * 900)}`,
      from: user?.name || 'Artisan',
      material: item.material,
      qty: `${item.minStock} ${item.unit}`,
      amount: item.minStock * 50,
      status: 'Pending',
      paymentStatus: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };
    setPurchaseOrders(prev => [newPO, ...prev]);
    addNotification(`Restock PO ${newPO.id} sent for ${item.material}`);
    setToast({ msg: `Purchase order ${newPO.id} sent to ${item.supplier}!`, type: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Raw Material Inventory</h2>
          <p className="text-sm text-gray-500">Track workshop materials and send purchase orders to suppliers.</p>
        </div>
        <div className="flex gap-2">
          <span className="badge bg-red-100 text-red-700">{inventory.filter(i => i.status === 'Critical').length} Critical</span>
          <span className="badge bg-yellow-100 text-yellow-700">{inventory.filter(i => i.status === 'Low').length} Low</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {inventory.map(item => (
          <div key={item.id} className={`card border-l-4 ${item.status === 'Critical' ? 'border-red-400' : item.status === 'Low' ? 'border-yellow-400' : 'border-green-400'}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-800">{item.material}</h3>
                <p className="text-xs text-gray-400">Supplier: {item.supplier}</p>
              </div>
              <Badge status={item.status} />
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-2xl font-bold text-gray-800">{item.quantity} <span className="text-sm font-normal text-gray-500">{item.unit}</span></p>
                <p className="text-xs text-gray-400">Minimum threshold: {item.minStock} {item.unit}</p>
              </div>
              {item.status !== 'Good' && <AlertTriangle size={20} className={item.status === 'Critical' ? 'text-red-500' : 'text-yellow-500'} />}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => adjustStock(item.id, -5)} className="flex-1 py-1.5 text-xs font-medium border border-gray-200 rounded-lg hover:bg-gray-50">-5 Use</button>
              <button onClick={() => adjustStock(item.id, 10)} className="flex-1 py-1.5 text-xs font-medium bg-green-100 text-green-700 rounded-lg hover:bg-green-200">+10 Add</button>
              <button onClick={() => requestRestock(item)} className="py-1.5 px-3 text-xs font-medium bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-1">
                <ShoppingCart size={12} /> Reorder
              </button>
            </div>
          </div>
        ))}
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
