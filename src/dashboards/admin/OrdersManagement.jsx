import { useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/UI';
import { ORDER_STATUS_FLOW } from '../../data/mockData';

export default function OrdersManagement() {
  const { orders, updateOrderStatus } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.buyer.toLowerCase().includes(search.toLowerCase()) || o.product.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || o.status === filter;
    return matchSearch && matchFilter;
  });

  const advance = (order) => {
    const idx = ORDER_STATUS_FLOW.indexOf(order.status);
    if (idx < ORDER_STATUS_FLOW.length - 1) updateOrderStatus(order.id, ORDER_STATUS_FLOW[idx + 1]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Orders Management</h2>
        <div className="flex gap-3 flex-wrap">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input-field pl-9 w-48" placeholder="Search orders..." value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <select className="input-field w-40" value={filter} onChange={e=>setFilter(e.target.value)}>
            <option value="All">All Status</option>
            {ORDER_STATUS_FLOW.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {['Order ID','Product','Buyer','Artisan','Amount','Date','Status','Action'].map(h=>(
                <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-3 font-medium text-purple-600">{o.id}</td>
                <td className="py-3 px-3 text-gray-700 max-w-32 truncate">{o.product}</td>
                <td className="py-3 px-3 text-gray-600">{o.buyer}</td>
                <td className="py-3 px-3 text-gray-600">{o.artisan}</td>
                <td className="py-3 px-3 font-semibold text-gray-800">₹{o.amount.toLocaleString()}</td>
                <td className="py-3 px-3 text-gray-500">{o.date}</td>
                <td className="py-3 px-3"><Badge status={o.status} /></td>
                <td className="py-3 px-3">
                  {o.status !== 'Delivered' && (
                    <button onClick={()=>advance(o)} className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-200 transition-colors font-medium whitespace-nowrap">
                      Advance →
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No orders found</p>}
      </div>
    </div>
  );
}
