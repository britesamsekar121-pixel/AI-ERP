import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ShoppingBag, Mic, Briefcase, Brain, ArrowRight, Star, TrendingUp, Menu, X, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

const features = [
  { icon: BarChart3, title: 'ERP Management', desc: 'Complete inventory, production, quality checks, orders, attendance, and payments management for rural manufacturers.', color: 'bg-purple-100 text-purple-600' },
  { icon: Brain, title: 'AI & Data Insights', desc: 'Smart analytics, AI Advertisement Studio, demand forecasting, and data-driven business recommendations.', color: 'bg-blue-100 text-blue-600' },
  { icon: ShoppingBag, title: 'Direct Marketplace', desc: 'Connect artisans directly with buyers. Transparent pricing, order tracking, and zero middlemen.', color: 'bg-green-100 text-green-600' },
  { icon: Briefcase, title: 'Career Opportunities', desc: 'Discover exhibitions, skill training programs, and government schemes matched to artisan profiles.', color: 'bg-orange-100 text-orange-600' },
  { icon: Mic, title: 'Multilingual Voice Assistant', desc: 'Interactive voice assistant in Tamil, Hindi, Telugu & English for effortless hands-free ERP access.', color: 'bg-pink-100 text-pink-600' },
  { icon: TrendingUp, title: 'External Data Intelligence', desc: 'Simulated raw material price updates, festival demand spikes, and weather alerts for production planning.', color: 'bg-indigo-100 text-indigo-600' },
];

const stats = [
  { value: '2,500+', label: 'Artisans Registered' },
  { value: '₹45L+', label: 'Sales Facilitated' },
  { value: '150+', label: 'Clusters Connected' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const testimonials = [
  { name: 'Ravi Kumar', role: 'Potter, Thanjavur', text: 'This platform helped me reach buyers across India. My income doubled in 6 months!', rating: 5 },
  { name: 'Lakshmi Devi', role: 'Weaver, Kanchipuram', text: 'The AI advertisement feature is amazing. It creates beautiful ads for my sarees in Tamil and English.', rating: 5 },
  { name: 'Murugan', role: 'Wood Carver, Coimbatore', text: 'I found a government scheme through the career section that gave me ₹1.5 lakh equipment grant.', rating: 5 },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactError('');
    if (!contact.name.trim() || !contact.email.trim() || !contact.message.trim()) {
      setContactError('Please fill in your name, email, and message.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(contact.email)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    setContactSent(true);
    setContact({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <BarChart3 size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">Rural<span className="text-purple-600">ERP</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">Features</a>
            <Link to="/marketplace" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">Marketplace</Link>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors">Contact</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
            <Link to="/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            {['Features', 'About', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-gray-600 py-2">{item}</a>
            ))}
            <Link to="/marketplace" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-gray-600 py-2">Marketplace</Link>
            <Link to="/login" className="block btn-secondary text-center text-sm">Login</Link>
            <Link to="/register" className="block btn-primary text-center text-sm">Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20 px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200 rounded-full opacity-20 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star size={14} className="fill-current" /> AI-Powered Rural Manufacturing Ecosystem
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              AI-Powered<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Rural Manufacturing</span><br />ERP
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Empowering Rural Artisans and Manufacturing Clusters with smart ERP workflows, direct marketplace access, and multilingual AI assistance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2 text-base py-3 px-8">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/marketplace" className="btn-secondary flex items-center gap-2 text-base py-3 px-8">
                <ShoppingBag size={18} /> Explore Marketplace
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-purple-700">{s.value}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80" alt="Rural Pottery" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80" alt="Handicraft Wood Carving" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" />
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80" alt="Handloom Textiles" className="rounded-2xl shadow-lg w-full h-48 object-cover -mt-4" />
            <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" alt="Brass Craftsmanship" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-4" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Everything You Need to Grow</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">A centralized SaaS ecosystem uniting rural artisans, suppliers, buyers, and cluster administrators.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card hover:shadow-md transition-shadow group">
                <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Bridging Rural Craftsmanship and Global Markets</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">RuralERP solves the real operational challenges faced by rural manufacturing clusters — fragmented supply chains, lack of digital visibility, language barriers, and unpredictable demand.</p>
            <div className="space-y-3">
              {[
                'Direct buyer-seller connections without middlemen',
                'AI-powered Advertisement Studio & demand forecasting',
                'Multilingual voice support for Tamil, Hindi, Telugu & English',
                'Government scheme discovery and skill training matching',
                'Real-time raw material price, festival, and weather alerts',
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80" alt="Terracotta Artisan" className="rounded-2xl shadow-lg w-full h-56 object-cover" />
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80" alt="Bamboo Furniture" className="rounded-2xl shadow-lg w-full h-56 object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What Artisans Say</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="card">
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 text-sm mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Get In Touch</h2>
            <p className="text-gray-500">Connect with our Rural Cluster Support Team for onboarding and partnerships.</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-2 card space-y-4">
              <h3 className="font-bold text-gray-800">Cluster Support Desk</h3>
              <div className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin size={18} className="text-purple-600 flex-shrink-0 mt-0.5" />
                <span>Cluster Innovation Bhavan, Thanjavur, Tamil Nadu 613001</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={18} className="text-purple-600 flex-shrink-0" />
                <span>support@ruralerp.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone size={18} className="text-purple-600 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="md:col-span-3 card space-y-4">
              <input
                className="input-field"
                placeholder="Your Name"
                value={contact.name}
                onChange={e => setContact({ ...contact, name: e.target.value })}
              />
              <input
                className="input-field"
                placeholder="Email Address"
                type="email"
                value={contact.email}
                onChange={e => setContact({ ...contact, email: e.target.value })}
              />
              <textarea
                className="input-field resize-none"
                rows={4}
                placeholder="Your Message"
                value={contact.message}
                onChange={e => setContact({ ...contact, message: e.target.value })}
              />
              {contactError && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-xl">{contactError}</p>}
              {contactSent && <p className="text-sm text-green-700 bg-green-50 px-3 py-2 rounded-xl">Thank you! Your inquiry has been received by our cluster team.</p>}
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center"><BarChart3 size={16} className="text-white" /></div>
              <span className="font-bold text-lg">RuralERP</span>
            </div>
            <p className="text-gray-400 text-sm">Empowering rural artisans and manufacturing clusters with AI and modern ERP technology.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">ERP Portals</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Register Cluster</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Portals</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/register/artisan" className="hover:text-white transition-colors">Artisan Portal</Link></li>
              <li><Link to="/register/buyer" className="hover:text-white transition-colors">Buyer Marketplace</Link></li>
              <li><Link to="/register/supplier" className="hover:text-white transition-colors">Supplier Hub</Link></li>
              <li><Link to="/register/admin" className="hover:text-white transition-colors">Cluster Admin</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">About Mission</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Demo Credentials</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © 2026 RuralERP Ecosystem. Empowering India's Rural Artisans.
        </div>
      </footer>
    </div>
  );
}
