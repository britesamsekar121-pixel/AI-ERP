import { useApp } from '../../context/AppContext';
import { Users, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react';
import { StatCard, Badge } from '../../components/UI';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { SALES_DATA, CATEGORY_DATA } from '../../data/mockData';

export default function AdminOverview() {
  const { orders, artisans, alerts } = useApp();

  // Baseline cluster history + live prototype interactions
  const totalArtisans = 15 + artisans.length; // 20 initially
  const totalOrders = 149 + orders.length; // 156 initially (7 initial orders)
  const orderAmountSum = orders.reduce((s, o) => s + o.amount, 0);
  const totalSales = 222350 + orderAmountSum; // 2,45,000 initially
  const pendingAlerts = alerts.filter(a => !a.acknowledged && a.severity !== 'low').length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Artisans" value={totalArtisans} color="text-purple-600" bg="bg-purple-100" trend="+3 this month" />
        <StatCard icon={ShoppingCart} label="Total Orders" value={totalOrders} color="text-blue-600" bg="bg-blue-100" trend="+12 this week" />
        <StatCard icon={TrendingUp} label="Total Sales" value={`₹${totalSales.toLocaleString('en-IN')}`} color="text-green-600" bg="bg-green-100" trend="+18% vs last month" />
        <StatCard icon={AlertTriangle} label="Pending Alerts" value={pendingAlerts} color="text-orange-600" bg="bg-orange-100" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h3 className="font-semibold text-gray-800 mb-4">Sales Overview (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={SALES_DATA}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Sales']} />
              <Area type="monotone" dataKey="sales" stroke="#9333ea" fill="url(#salesGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, 'Share']} />
              <Legend iconType="circle" iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders + Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Recent Cluster Orders</h3>
          <div className="space-y-3">
            {orders.slice(0, 5).map(o => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{o.id} · {o.product}</p>
                  <p className="text-xs text-gray-400">Buyer: {o.buyer} · Artisan: {o.artisan}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">₹{o.amount.toLocaleString()}</p>
                  <Badge status={o.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Quick Intelligence Alerts</h3>
          <div className="space-y-3">
            {alerts.slice(0, 4).map(a => (
              <div key={a.id} className={`p-3 rounded-xl border ${a.severity === 'high' ? 'bg-red-50 border-red-100' : a.severity === 'medium' ? 'bg-orange-50 border-orange-100' : 'bg-blue-50 border-blue-100'}`}>
                <p className="text-sm font-semibold text-gray-800">{a.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.message}</p>
                <p className="text-xs text-gray-400 mt-1">{a.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
