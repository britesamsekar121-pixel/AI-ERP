import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { SALES_DATA, CATEGORY_DATA } from '../../data/mockData';

const monthlyOrders = SALES_DATA.map(d => ({ ...d, target: d.orders + 10 }));

export default function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Reports & Analytics</h2>

      <div className="grid sm:grid-cols-4 gap-4">
        {[{label:'Avg Order Value',value:'₹1,570',change:'+8%'},{label:'Conversion Rate',value:'68%',change:'+5%'},{label:'Return Rate',value:'2.3%',change:'-1%'},{label:'Active Artisans',value:'18/20',change:'90%'}].map(s=>(
          <div key={s.label} className="card text-center">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-gray-800">{s.value}</p>
            <p className="text-xs text-green-600 font-medium mt-1">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={SALES_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{fontSize:12}} />
              <YAxis tick={{fontSize:12}} tickFormatter={v=>`₹${v/1000}K`} />
              <Tooltip formatter={v=>[`₹${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="sales" fill="#9333ea" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-800 mb-4">Orders vs Target</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={monthlyOrders}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{fontSize:12}} />
              <YAxis tick={{fontSize:12}} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="orders" stroke="#9333ea" strokeWidth={2} dot={{r:4}} name="Actual" />
              <Line type="monotone" dataKey="target" stroke="#e5e7eb" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">Category Performance</h3>
        <div className="space-y-3">
          {CATEGORY_DATA.map(c => (
            <div key={c.name} className="flex items-center gap-4">
              <span className="text-sm text-gray-600 w-24">{c.name}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                <div className="h-2.5 rounded-full transition-all duration-500" style={{width:`${c.value}%`, backgroundColor:c.color}} />
              </div>
              <span className="text-sm font-semibold text-gray-700 w-10 text-right">{c.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
