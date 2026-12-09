import { useState } from 'react';
import { CalendarCheck, Clock, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Badge, Toast } from '../../components/UI';

export default function ArtisanAttendance() {
  const { attendance, markAttendance } = useApp();
  const { user } = useAuth();
  const [shift, setShift] = useState('Morning Workshop Shift');
  const [toast, setToast] = useState(null);

  const [today] = useState(() => new Date().toISOString().split('T')[0]);
  const myRecords = attendance.filter(a => a.artisanId === user?.id || a.artisan === user?.name);
  const todayRecord = myRecords.find(a => a.date === today);

  const handleMark = () => {
    const res = markAttendance({
      artisanId: user?.id,
      artisan: user?.name,
      cluster: user?.cluster || 'Thanjavur',
      shift,
    });
    setToast({
      msg: res.action === 'checkin' ? `Checked in at ${res.time}!` : `Checked out at ${res.time}!`,
      type: 'success',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <CalendarCheck size={22} className="text-green-600" /> Workshop Attendance
          </h2>
          <p className="text-sm text-gray-500">Record daily workshop check-in/check-out for cluster attendance tracking.</p>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700">Today's Status ({today})</p>
            <h3 className="text-xl font-bold text-gray-900 mt-1">
              {todayRecord ? (todayRecord.checkOut === '—' ? 'Checked In (Active)' : 'Shift Completed') : 'Not Checked In Yet'}
            </h3>
            {todayRecord && (
              <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                <Clock size={14} /> Check-in: <strong>{todayRecord.checkIn}</strong> · Check-out: <strong>{todayRecord.checkOut}</strong>
              </p>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            {!todayRecord && (
              <select className="input-field bg-white sm:w-52" value={shift} onChange={e => setShift(e.target.value)}>
                <option>Morning Workshop Shift</option>
                <option>Morning Kiln Batch</option>
                <option>Glazing & Painting</option>
                <option>Afternoon Packaging</option>
              </select>
            )}
            <button
              onClick={handleMark}
              className={`py-2.5 px-6 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 ${
                todayRecord && todayRecord.checkOut !== '—'
                  ? 'bg-gray-400 cursor-not-allowed'
                  : todayRecord
                  ? 'bg-orange-500 hover:bg-orange-600'
                  : 'bg-green-600 hover:bg-green-700'
              }`}
              disabled={todayRecord && todayRecord.checkOut !== '—'}
            >
              <CheckCircle size={18} />
              {todayRecord ? (todayRecord.checkOut === '—' ? 'Check Out Now' : 'Completed Today') : 'Mark Present (Check In)'}
            </button>
          </div>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <h3 className="font-semibold text-gray-800 mb-4">Attendance History</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              {['Date', 'Shift', 'Check In', 'Check Out', 'Status'].map(h => (
                <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {myRecords.map(r => (
              <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-3 px-3 font-medium text-gray-800">{r.date}</td>
                <td className="py-3 px-3 text-gray-600">{r.shift}</td>
                <td className="py-3 px-3 text-gray-600">{r.checkIn}</td>
                <td className="py-3 px-3 text-gray-600">{r.checkOut}</td>
                <td className="py-3 px-3"><Badge status={r.status === 'Present' ? 'Active' : r.status} /></td>
              </tr>
            ))}
            {myRecords.length === 0 && (
              <tr><td colSpan={5} className="py-8 text-center text-gray-400">No attendance records yet. Mark your first check-in above!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
