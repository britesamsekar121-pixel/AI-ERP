import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/UI';
import { AlertTriangle } from 'lucide-react';

export default function InventoryOverview() {
  const { inventory, setInventory } = useApp();

  const updateQty = (id, delta) => {
    setInventory(prev => prev.map(i => i.id === id ? {
      ...i,
      quantity: Math.max(0, i.quantity + delta),
      status: (i.quantity + delta) <= 0 ? 'Critical' : (i.quantity + delta) < i.minStock ? 'Low' : 'Good'
    } : i));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Inventory Overview</h2>
        <div className="flex gap-2">
          {[['Good','bg-green-100 text-green-700'],['Low','bg-yellow-100 text-yellow-700'],['Critical','bg-red-100 text-red-700']].map(([s,c])=>(
            <span key={s} className={`badge ${c}`}>{inventory.filter(i=>i.status===s).length} {s}</span>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {inventory.map(item => (
          <div key={item.id} className={`card border-l-4 ${item.status==='Critical'?'border-red-400':item.status==='Low'?'border-yellow-400':'border-green-400'}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-800">{item.material}</h3>
                <p className="text-xs text-gray-400">Supplier: {item.supplier}</p>
              </div>
              <Badge status={item.status} />
            </div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-2xl font-bold text-gray-800">{item.quantity} <span className="text-sm font-normal text-gray-500">{item.unit}</span></p>
                <p className="text-xs text-gray-400">Min stock: {item.minStock} {item.unit}</p>
              </div>
              {item.status !== 'Good' && <AlertTriangle size={20} className={item.status==='Critical'?'text-red-500':'text-yellow-500'} />}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>updateQty(item.id,-10)} className="flex-1 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">-10</button>
              <button onClick={()=>updateQty(item.id,10)} className="flex-1 py-1.5 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">+10</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
