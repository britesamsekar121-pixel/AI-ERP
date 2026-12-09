import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { ShoppingCart, Package, TrendingUp, AlertTriangle, Plus, CheckSquare, Star, Briefcase } from 'lucide-react';
import { StatCard, Badge } from '../../components/UI';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SALES_DATA } from '../../data/mockData';

export default function ArtisanOverview() {
  const { orders, alerts } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();

  const myOrders = orders.filter(o => o.artisanId === user?.id || o.artisan === user?.name);
  const newOrders = myOrders.filter(o => o.status === 'Pending').length;
  const inProd = myOrders.filter(o => o.status === 'In Production').length;
  const deliveredEarnings = myOrders.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.amount, 0);
  const displayEarnings = user?.id === 2 ? 47100 + deliveredEarnings : deliveredEarnings;
  const displayNewOrders = user?.id === 2 ? Math.max(5, newOrders + 3) : newOrders;
  const displayInProd = user?.id === 2 ? Math.max(12, inProd + 11) : inProd;
  const activeAlertsCount = alerts.filter(a => !a.acknowledged).length;

  const quickActions = [
    { label: 'Add Product', icon: Plus, color: 'bg-purple-600 hover:bg-purple-700', to: '/artisan/products' },
    { label: 'Mark Attendance', icon: CheckSquare, color: 'bg-green-600 hover:bg-green-700', to: '/artisan/attendance' },
    { label: 'Create Ad (AI)', icon: Star, color: 'bg-blue-600 hover:bg-blue-700', to: '/artisan/advertisement' },
    { label: 'View Opportunities', icon: Briefcase, color: 'bg-orange-600 hover:bg-orange-700', to: '/artisan/career' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-white/80 text-xs uppercase tracking-wider font-semibold">Artisan ERP Workspace</p>
          <h2 className="text-2xl font-bold mt-1">Welcome, {user?.name}</h2>
          <p className="text-white/80 text-sm">{user?.business || 'Craft Workshop'} · {user?.cluster || 'Rural Cluster'}</p>
        </div>
        <button
          onClick={() => navigate('/artisan/voice')}
          className="bg-white/15 hover:bg-white/25 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
        >
          Open Voice Assistant
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={ShoppingCart} label="New Orders" value={displayNewOrders} color="text-blue-600" bg="bg-blue-100" />
        <StatCard icon={Package} label="In Production" value={displayInProd} color="text-purple-600" bg="bg-purple-100" />
        <StatCard icon={TrendingUp} label="Earnings" value={`₹${displayEarnings.toLocaleString()}`} color="text-green-600" bg="bg-green-100" trend="+12% this month" />
        <StatCard icon={AlertTriangle} label="Alerts" value={user?.id === 2 ? Math.min(1, activeAlertsCount) || 1 : activeAlertsCount} color="text-orange-600" bg="bg-orange-100" />
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(a => (
            <button
              key={a.label}
              onClick={() => navigate(a.to)}
              className={`${a.color} text-white rounded-xl p-4 flex flex-col items-center gap-2 transition-all hover:shadow-md`}
            >
              <a.icon size={22} />
              <span className="text-sm font-medium text-center">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">My Sales Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={SALES_DATA}>
              <defs>
                <linearGradient id="artGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Sales']} />
              <Area type="monotone" dataKey="sales" stroke="#10b981" fill="url(#artGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Recent Orders</h3>
            <button onClick={() => navigate('/artisan/orders')} className="text-xs font-semibold text-purple-600 hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {myOrders.slice(0, 4).map(o => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{o.id}</p>
                  <p className="text-xs text-gray-400">{o.product} · Buyer: {o.buyer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">₹{o.amount.toLocaleString()}</p>
                  <Badge status={o.status} />
                </div>
              </div>
            ))}
            {myOrders.length === 0 && <p className="text-gray-400 text-sm text-center py-6">No orders received yet. Add products so buyers can order!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
