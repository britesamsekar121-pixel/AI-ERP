import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/UI';
import { ORDER_STATUS_FLOW } from '../../data/mockData';
import { Package } from 'lucide-react';

export default function BuyerOrders() {
  const { orders } = useApp();
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');

  const myOrders = orders.filter(o => o.buyerId === user?.id || o.buyer === user?.name);
  const filtered = filter === 'All' ? myOrders : myOrders.filter(o => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">My Orders & Tracking ({myOrders.length})</h2>
        <div className="flex gap-2 flex-wrap">
          {['All', ...ORDER_STATUS_FLOW].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === s ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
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
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="font-bold text-blue-600">{o.id}</span>
                  <Badge status={o.status} />
                  <span className={`badge ${o.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    Payment: {o.paymentStatus || 'Paid'} ({o.paymentMethod || 'UPI'})
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800">{o.product}</h3>
                <p className="text-sm text-gray-500">Artisan: {o.artisan} · Qty: {o.quantity} · Ordered: {o.date}</p>
                <p className="text-xs text-gray-400 mt-1">Delivery: {o.address}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-800">₹{o.amount.toLocaleString()}</p>
                {o.status === 'Delivered' && <p className="text-xs text-green-600 font-medium mt-1">Delivered</p>}
              </div>
            </div>
            {/* 6-step Tracking */}
            <div className="mt-4">
              <p className="text-xs font-medium text-gray-500 mb-2">Live ERP Order Tracking</p>
              <div className="flex gap-1">
                {ORDER_STATUS_FLOW.map((s, i) => {
                  const current = ORDER_STATUS_FLOW.indexOf(o.status);
                  return (
                    <div key={s} className="flex-1 flex flex-col items-center gap-1">
                      <div className={`w-full h-2 rounded-full ${i <= current ? 'bg-blue-500' : 'bg-gray-200'}`} />
                      <span className={`text-[10px] hidden sm:block text-center leading-tight ${i <= current ? 'text-blue-700 font-semibold' : 'text-gray-400'}`}>
                        {s}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card text-center py-16">
            <Package size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No orders found in this status.</p>
          </div>
        )}
      </div>
    </div>
  );
}
