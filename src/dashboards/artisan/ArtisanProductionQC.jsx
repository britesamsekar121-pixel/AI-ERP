import { useState } from 'react';
import { Hammer, CheckCircle, ClipboardCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Badge, Modal, Toast } from '../../components/UI';
import { QUALITY_CHECKLIST_ITEMS } from '../../data/mockData';

export default function ArtisanProductionQC() {
  const { orders, updateOrderStatus } = useApp();
  const { user } = useAuth();
  const [qcOrder, setQcOrder] = useState(null);
  const [checks, setChecks] = useState([]);
  const [toast, setToast] = useState(null);

  const myOrders = orders.filter(o => o.artisanId === user?.id || o.artisan === user?.name);
  const productionQueue = myOrders.filter(o => ['Pending', 'Confirmed', 'In Production', 'Quality Checked'].includes(o.status));

  const openQC = (order) => {
    setQcOrder(order);
    setChecks(QUALITY_CHECKLIST_ITEMS.map(() => false));
  };

  const toggleCheck = (idx) => {
    setChecks(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const submitQC = () => {
    if (!checks.every(Boolean)) {
      setToast({ msg: 'Please complete all 4 quality inspection criteria.', type: 'warning' });
      return;
    }
    updateOrderStatus(qcOrder.id, 'Quality Checked', { qcPassed: true });
    setToast({ msg: `${qcOrder.id} passed Quality Check! Ready for shipping.`, type: 'success' });
    setQcOrder(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Hammer size={22} className="text-purple-600" /> Production & Quality Control
        </h2>
        <p className="text-sm text-gray-500">Manage manufacturing batches and complete quality inspection before dispatch.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-xs text-gray-500">Confirmed / Queued</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{myOrders.filter(o => o.status === 'Pending' || o.status === 'Confirmed').length}</p>
        </div>
        <div className="card text-center">
          <p className="text-xs text-gray-500">In Production</p>
          <p className="text-2xl font-bold text-purple-600 mt-1">{myOrders.filter(o => o.status === 'In Production').length}</p>
        </div>
        <div className="card text-center">
          <p className="text-xs text-gray-500">Quality Checked</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{myOrders.filter(o => o.qcPassed || o.status === 'Quality Checked' || o.status === 'Shipped' || o.status === 'Delivered').length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {productionQueue.map(o => (
          <div key={o.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-purple-600">{o.id}</span>
                <Badge status={o.status} />
                {o.qcPassed && <span className="badge bg-green-100 text-green-700">QC Verified</span>}
              </div>
              <h3 className="font-semibold text-gray-800">{o.product} × {o.quantity}</h3>
              <p className="text-xs text-gray-500">Buyer: {o.buyer} · Ordered: {o.date}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {(o.status === 'Pending' || o.status === 'Confirmed') && (
                <button
                  onClick={() => {
                    updateOrderStatus(o.id, 'In Production');
                    setToast({ msg: `${o.id} started production`, type: 'info' });
                  }}
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1"
                >
                  Start Production <ArrowRight size={14} />
                </button>
              )}
              {o.status === 'In Production' && (
                <button
                  onClick={() => openQC(o)}
                  className="btn-success text-xs py-2 px-4 flex items-center gap-1"
                >
                  <ClipboardCheck size={14} /> Run Quality Check
                </button>
              )}
              {o.status === 'Quality Checked' && (
                <button
                  onClick={() => {
                    updateOrderStatus(o.id, 'Shipped');
                    setToast({ msg: `${o.id} marked as Shipped`, type: 'success' });
                  }}
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1"
                >
                  Dispatch / Ship <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
        {productionQueue.length === 0 && (
          <div className="card text-center py-12 text-gray-400">
            <CheckCircle size={36} className="mx-auto mb-2 text-green-400" />
            All orders have been processed and shipped!
          </div>
        )}
      </div>

      <Modal open={!!qcOrder} onClose={() => setQcOrder(null)} title={`Quality Inspection — ${qcOrder?.id}`}>
        {qcOrder && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Verify all quality standards for <strong>{qcOrder.product}</strong> before approving shipment:</p>
            <div className="space-y-2.5">
              {QUALITY_CHECKLIST_ITEMS.map((item, idx) => (
                <label key={item} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 cursor-pointer hover:bg-purple-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={checks[idx] || false}
                    onChange={() => toggleCheck(idx)}
                    className="mt-0.5 w-4 h-4 accent-purple-600"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setQcOrder(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={submitQC} className="btn-success flex-1">Approve Quality Check</button>
            </div>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
