import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge, Toast } from '../../components/UI';

const PO_FLOW = ['Pending', 'Processing', 'In Transit', 'Delivered'];

export default function SupplierOrders() {
  const { purchaseOrders, setPurchaseOrders, addNotification } = useApp();
  const [filter, setFilter] = useState('All');
  const [toast, setToast] = useState(null);

  const filtered = filter === 'All' ? purchaseOrders : purchaseOrders.filter(o => o.status === filter);

  const advance = (id) => {
    setPurchaseOrders(prev =>
      prev.map(o => {
        if (o.id !== id) return o;
        const idx = PO_FLOW.indexOf(o.status);
        const nextStatus = idx < PO_FLOW.length - 1 ? PO_FLOW[idx + 1] : o.status;
        addNotification(`Purchase Order ${id} updated to ${nextStatus}`);
        setToast({ msg: `${id} moved to ${nextStatus}`, type: 'success' });
        return { ...o, status: nextStatus, paymentStatus: nextStatus === 'Delivered' ? 'Paid' : o.paymentStatus };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Incoming Purchase Orders & Supply History</h2>
        <div className="flex gap-2 flex-wrap">
          {['All', ...PO_FLOW].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === s ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {['PO ID', 'From Artisan', 'Material', 'Quantity', 'Amount', 'Date', 'Order Status', 'Payment', 'Action'].map(h => (
                <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 px-3 font-medium text-orange-600">{o.id}</td>
                <td className="py-3 px-3 text-gray-700">{o.from}</td>
                <td className="py-3 px-3 text-gray-600">{o.material}</td>
                <td className="py-3 px-3 text-gray-600">{o.qty}</td>
                <td className="py-3 px-3 font-semibold text-gray-800">₹{o.amount.toLocaleString()}</td>
                <td className="py-3 px-3 text-gray-500">{o.date}</td>
                <td className="py-3 px-3"><Badge status={o.status} /></td>
                <td className="py-3 px-3">
                  <span className={`badge ${o.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {o.paymentStatus || 'Pending'}
                  </span>
                </td>
                <td className="py-3 px-3">
                  {o.status !== 'Delivered' && (
                    <button onClick={() => advance(o.id)} className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-lg hover:bg-orange-200 font-medium whitespace-nowrap">
                      Advance →
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
