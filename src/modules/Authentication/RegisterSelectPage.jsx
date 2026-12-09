import { Link, useNavigate } from 'react-router-dom';
import { Users, ShoppingBag, Truck, Shield, ArrowRight, BarChart3 } from 'lucide-react';

const USER_TYPES = [
  { type:'artisan', icon: Users, title:'Artisan / Manufacturer', desc:'Register as a rural artisan or small manufacturer to manage products, orders, and grow your business.', color:'bg-green-50 border-green-200 hover:border-green-400', iconBg:'bg-green-100 text-green-600', badge:'Most Popular' },
  { type:'buyer', icon: ShoppingBag, title:'Buyer / Customer', desc:'Browse and purchase authentic handcrafted products directly from rural artisans.', color:'bg-blue-50 border-blue-200 hover:border-blue-400', iconBg:'bg-blue-100 text-blue-600', badge:'' },
  { type:'supplier', icon: Truck, title:'Supplier', desc:'Supply raw materials to artisans and manufacturers. Manage orders and track payments.', color:'bg-orange-50 border-orange-200 hover:border-orange-400', iconBg:'bg-orange-100 text-orange-600', badge:'' },
  { type:'admin', icon: Shield, title:'Cluster Admin', desc:'Manage your manufacturing cluster, monitor artisans, and oversee operations.', color:'bg-purple-50 border-purple-200 hover:border-purple-400', iconBg:'bg-purple-100 text-purple-600', badge:'' },
];

export default function RegisterSelectPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <BarChart3 size={22} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-gray-900">Rural<span className="text-purple-600">ERP</span></span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Join RuralERP</h1>
          <p className="text-gray-500 mt-2">Choose your account type to get started</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {USER_TYPES.map(({ type, icon: Icon, title, desc, color, iconBg, badge }) => (
            <div key={type} className={`relative card border-2 ${color} cursor-pointer transition-all duration-200 hover:shadow-md`} onClick={() => navigate(`/register/${type}`)}>
              {badge && <span className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">{badge}</span>}
              <div className={`w-12 h-12 ${iconBg} rounded-2xl flex items-center justify-center mb-4`}><Icon size={22} /></div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">{desc}</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-purple-600">
                Register Now <ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account? <Link to="/login" className="text-purple-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
