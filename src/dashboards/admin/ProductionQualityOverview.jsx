import { useState } from 'react';
import { Hammer, ClipboardCheck, CalendarCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge, Toast } from '../../components/UI';

export default function ProductionQualityOverview() {
  const { orders, updateOrderStatus, attendance } = useApp();
  const [tab, setTab] = useState('production');
  const [toast, setToast] = useState(null);

  const inProd = orders.filter(o => o.status === 'Confirmed' || o.status === 'In Production');
  const qcList = orders.filter(o => o.status === 'In Production' || o.status === 'Quality Checked' || o.status === 'Shipped' || o.status === 'Delivered');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Production, Quality & Attendance</h2>
        <div className="flex gap-2">
          {[
            { id: 'production', label: 'Production', icon: Hammer },
            { id: 'quality', label: 'Quality Control', icon: ClipboardCheck },
            { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                tab === id ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'production' && (
        <div className="card space-y-4">
          <h3 className="font-semibold text-gray-800">Active Production Batches ({inProd.length})</h3>
          {inProd.map(o => (
            <div key={o.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-gray-50">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-purple-600 text-sm">{o.id}</span>
                  <Badge status={o.status} />
                </div>
                <p className="font-medium text-gray-800 text-sm">{o.product} (Qty: {o.quantity})</p>
                <p className="text-xs text-gray-500">Artisan: {o.artisan} · Buyer: {o.buyer}</p>
              </div>
              <button
                onClick={() => {
                  const next = o.status === 'Confirmed' ? 'In Production' : 'Quality Checked';
                  updateOrderStatus(o.id, next, next === 'Quality Checked' ? { qcPassed: true } : {});
                  setToast({ msg: `${o.id} moved to ${next}`, type: 'success' });
                }}
                className="btn-primary text-xs py-2 px-4 self-start sm:self-auto"
              >
                {o.status === 'Confirmed' ? 'Start Production' : 'Mark QC Passed'}
              </button>
            </div>
          ))}
          {inProd.length === 0 && <p className="text-center text-gray-400 py-8 text-sm">No active production batches right now.</p>}
        </div>
      )}

      {tab === 'quality' && (
        <div className="card overflow-x-auto">
          <h3 className="font-semibold text-gray-800 mb-4">Cluster Quality Inspection Log</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Order ID', 'Product', 'Artisan', 'Order Status', 'QC Result', 'Action'].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {qcList.map(o => (
                <tr key={o.id} className="border-b border-gray-50">
                  <td className="py-3 px-3 font-medium text-purple-600">{o.id}</td>
                  <td className="py-3 px-3 text-gray-800">{o.product}</td>
                  <td className="py-3 px-3 text-gray-600">{o.artisan}</td>
                  <td className="py-3 px-3"><Badge status={o.status} /></td>
                  <td className="py-3 px-3">
                    <span className={`badge ${o.qcPassed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {o.qcPassed ? 'Passed' : 'Awaiting QC'}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    {!o.qcPassed && (
                      <button
                        onClick={() => {
                          updateOrderStatus(o.id, 'Quality Checked', { qcPassed: true });
                          setToast({ msg: `QC approved for ${o.id}`, type: 'success' });
                        }}
                        className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-200 font-medium"
                      >
                        Approve QC
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'attendance' && (
        <div className="card overflow-x-auto">
          <h3 className="font-semibold text-gray-800 mb-4">Artisan Attendance Roster</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Artisan', 'Cluster', 'Date', 'Shift', 'Check In', 'Check Out', 'Status'].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attendance.map(r => (
                <tr key={r.id} className="border-b border-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-800">{r.artisan}</td>
                  <td className="py-3 px-3 text-gray-600">{r.cluster}</td>
                  <td className="py-3 px-3 text-gray-600">{r.date}</td>
                  <td className="py-3 px-3 text-gray-600">{r.shift}</td>
                  <td className="py-3 px-3 text-gray-600">{r.checkIn}</td>
                  <td className="py-3 px-3 text-gray-600">{r.checkOut}</td>
                  <td className="py-3 px-3"><Badge status="Active" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
