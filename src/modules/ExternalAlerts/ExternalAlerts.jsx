import { useState } from 'react';
import { CloudRain, TrendingUp, ShoppingBag, Globe, TrendingDown, AlertTriangle, CheckCircle, Info, Sun, Cloud } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WEATHER_FORECAST, MATERIAL_PRICE_TRENDS } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ICON_MAP = {
  TrendingUp,
  ShoppingBag,
  CloudRain,
  Globe,
  TrendingDown,
};

const TYPE_FILTERS = [
  { id: 'all', label: 'All Alerts' },
  { id: 'price', label: 'Material Prices' },
  { id: 'demand', label: 'Festival Demand' },
  { id: 'weather', label: 'Weather & Rain' },
  { id: 'opportunity', label: 'Market Opportunities' },
];

export default function ExternalAlerts() {
  const { alerts, toggleAcknowledgeAlert } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.type === filter);

  return (
    <div className="space-y-6">
      {/* Header + Simulated Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <AlertTriangle size={22} className="text-orange-500" /> External Data Intelligence
          </h2>
          <p className="text-sm text-gray-500">Raw material price fluctuations, festival demand spikes, weather forecasts & production guidance.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
          <Info size={14} /> Simulated Data Mode (Prototype)
        </span>
      </div>

      {/* Weather Forecast Strip */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <CloudRain size={18} className="text-blue-600" /> 5-Day Cluster Weather & Drying Forecast (Simulated)
          </h3>
          <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full">
            Rain expected in 2 days — adjust outdoor drying schedules
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {WEATHER_FORECAST.map(w => (
            <div
              key={w.day}
              className={`p-3 rounded-xl border text-center ${
                w.dryingSafe ? 'bg-green-50/50 border-green-100' : 'bg-orange-50 border-orange-200'
              }`}
            >
              <p className="text-xs font-semibold text-gray-700">{w.day}</p>
              <div className="my-2 flex justify-center">
                {w.rainChance > 50 ? (
                  <CloudRain size={22} className="text-blue-600" />
                ) : w.rainChance > 25 ? (
                  <Cloud size={22} className="text-gray-500" />
                ) : (
                  <Sun size={22} className="text-yellow-500" />
                )}
              </div>
              <p className="text-lg font-bold text-gray-800">{w.temp}</p>
              <p className="text-xs text-gray-500">{w.condition}</p>
              <p className="text-xs mt-1 font-medium text-blue-600">Rain: {w.rainChance}%</p>
              <span className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${w.dryingSafe ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {w.dryingSafe ? 'Drying OK' : 'Move Indoors'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        {TYPE_FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
              filter === f.id ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Alerts List + Price Trend Chart */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filtered.map(a => {
            const Icon = ICON_MAP[a.icon] || AlertTriangle;
            const style =
              a.severity === 'high'
                ? 'border-red-200 bg-red-50/50'
                : a.severity === 'medium'
                ? 'border-orange-200 bg-orange-50/50'
                : 'border-blue-200 bg-blue-50/50';
            const iconBg =
              a.severity === 'high'
                ? 'bg-red-100 text-red-600'
                : a.severity === 'medium'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-blue-100 text-blue-600';

            return (
              <div key={a.id} className={`card border ${style} ${a.acknowledged ? 'opacity-65' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-gray-800 text-sm">{a.title}</h3>
                      <span className="text-xs text-gray-400">{a.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{a.message}</p>
                    {a.recommendation && (
                      <div className="bg-white/90 border border-gray-100 rounded-xl p-2.5 text-xs text-gray-700 mb-3">
                        <strong className="text-purple-700">Recommended Action:</strong> {a.recommendation}
                      </div>
                    )}
                    <button
                      onClick={() => toggleAcknowledgeAlert(a.id)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors ${
                        a.acknowledged ? 'bg-green-100 text-green-700' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <CheckCircle size={13} />
                      {a.acknowledged ? 'Acknowledged' : 'Mark Acknowledged'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Raw Material Price Chart */}
        <div className="card h-fit">
          <h3 className="font-semibold text-gray-800 mb-1">Raw Material Price Index</h3>
          <p className="text-xs text-gray-400 mb-4">Simulated regional mandi rates (₹)</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={MATERIAL_PRICE_TRENDS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="wood" stroke="#ea580c" strokeWidth={2} name="Teak Wood (₹/pc)" />
              <Line type="monotone" dataKey="brass" stroke="#9333ea" strokeWidth={2} name="Brass (₹/kg)" />
              <Line type="monotone" dataKey="silk" stroke="#2563eb" strokeWidth={2} name="Silk (₹/roll)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
