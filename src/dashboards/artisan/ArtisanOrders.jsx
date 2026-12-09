import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Badge, Toast } from '../../components/UI';
import { ORDER_STATUS_FLOW } from '../../data/mockData';

export default function ArtisanOrders() {
  const { orders, updateOrderStatus } = useApp();
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');
  const [toast, setToast] = useState(null);

  const myOrders = orders.filter(o => o.artisanId === user?.id || o.artisan === user?.name);
  const filtered = filter === 'All' ? myOrders : myOrders.filter(o => o.status === filter);

  const advance = (order) => {
    const idx = ORDER_STATUS_FLOW.indexOf(order.status);
    if (idx < ORDER_STATUS_FLOW.length - 1) {
      const nextStatus = ORDER_STATUS_FLOW[idx + 1];
      updateOrderStatus(order.id, nextStatus, nextStatus === 'Quality Checked' ? { qcPassed: true } : {});
      setToast({ msg: `${order.id} moved to ${nextStatus}`, type: 'success' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">My Orders ({myOrders.length})</h2>
        <div className="flex gap-2 flex-wrap">
          {['All', ...ORDER_STATUS_FLOW].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === s ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map(o => (
          <div key={o.id} className="card hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className="font-bold text-purple-600">{o.id}</span>
                  <Badge status={o.status} />
                  {o.paymentStatus && <Badge status={o.paymentStatus} />}
                </div>
                <h3 className="font-semibold text-gray-800">{o.product}</h3>
                <p className="text-sm text-gray-500">Buyer: {o.buyer} · Qty: {o.quantity} · Date: {o.date}</p>
                <p className="text-xs text-gray-400 mt-1">Delivery: {o.address}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">₹{o.amount.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">{o.paymentMethod || 'UPI'}</p>
                </div>
                {o.status !== 'Delivered' && (
                  <button onClick={() => advance(o)} className="btn-primary text-sm py-2 px-4 whitespace-nowrap">
                    → {ORDER_STATUS_FLOW[ORDER_STATUS_FLOW.indexOf(o.status) + 1]}
                  </button>
                )}
              </div>
            </div>
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex gap-1">
                {ORDER_STATUS_FLOW.map((s, i) => {
                  const current = ORDER_STATUS_FLOW.indexOf(o.status);
                  return <div key={s} className={`flex-1 h-1.5 rounded-full transition-colors ${i <= current ? 'bg-purple-500' : 'bg-gray-200'}`} />;
                })}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-400">Pending</span>
                <span className="text-xs text-gray-400">Delivered</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="card text-center py-12 text-gray-400">No orders in this category</div>}
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
