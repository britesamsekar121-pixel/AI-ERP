import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { BarChart3, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

const FORM_CONFIGS = {
  artisan: {
    title: 'Artisan / Manufacturer Registration',
    color: 'text-green-600',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters' },
      { name: 'business', label: 'Business / Workshop Name', type: 'text', placeholder: 'e.g. Ravi Pottery Works' },
      { name: 'category', label: 'Business Category', type: 'select', options: ['Pottery', 'Wood Carving', 'Textiles', 'Brass Work', 'Handicrafts', 'Furniture', 'Home Decor', 'Other Products'] },
      { name: 'cluster', label: 'Cluster Information', type: 'text', placeholder: 'e.g. Thanjavur Cluster' },
      { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Full address' },
    ],
  },
  buyer: {
    title: 'Buyer / Customer Registration',
    color: 'text-blue-600',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters' },
      { name: 'business', label: 'Company / Store Name (Optional)', type: 'text', placeholder: 'Optional for individual buyers', optional: true },
      { name: 'city', label: 'City', type: 'text', placeholder: 'e.g. Chennai' },
      { name: 'address', label: 'Delivery Address', type: 'textarea', placeholder: 'Full delivery address' },
    ],
  },
  supplier: {
    title: 'Supplier Registration',
    color: 'text-orange-600',
    fields: [
      { name: 'name', label: 'Contact Person Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters' },
      { name: 'business', label: 'Business Name', type: 'text', placeholder: 'e.g. Suresh Raw Materials' },
      { name: 'category', label: 'Business Category', type: 'select', options: ['Clay & Minerals', 'Wood & Timber', 'Metals', 'Textiles & Yarn', 'Dyes & Chemicals', 'Tools & Equipment', 'Other'] },
      { name: 'cluster', label: 'Serving Cluster', type: 'text', placeholder: 'e.g. Thanjavur & Kanchipuram' },
      { name: 'address', label: 'Business Address', type: 'textarea', placeholder: 'Full business address' },
    ],
  },
  admin: {
    title: 'Cluster Admin Registration',
    color: 'text-purple-600',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters' },
      { name: 'business', label: 'Cluster Organization Name', type: 'text', placeholder: 'e.g. Thanjavur Artisan Federation' },
      { name: 'category', label: 'Primary Cluster Category', type: 'select', options: ['Multi-Craft Cluster', 'Pottery & Terracotta', 'Handloom Textiles', 'Wood & Bamboo Craft', 'Metal Craft'] },
      { name: 'cluster', label: 'Cluster Name', type: 'text', placeholder: 'e.g. Thanjavur Manufacturing Cluster' },
      { name: 'address', label: 'Office Address', type: 'textarea', placeholder: 'Full office address' },
    ],
  },
};

export default function RegisterFormPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const { register } = useAuth();
  const { registerArtisanRecord } = useApp();
  const config = FORM_CONFIGS[type];
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!config) {
    return (
      <div className="p-8 text-center">
        Invalid registration type. <Link to="/register" className="text-purple-600 font-semibold">Go back</Link>
      </div>
    );
  }

  const validate = () => {
    const errs = {};
    config.fields.forEach(f => {
      if (!f.optional && !String(form[f.name] || '').trim()) {
        errs[f.name] = `${f.label} is required`;
      }
      if (f.name === 'email' && form.email && !/\S+@\S+\.\S+/.test(form.email)) {
        errs.email = 'Please enter a valid email address';
      }
      if (f.name === 'password' && form.password && form.password.length < 6) {
        errs.password = 'Password must be at least 6 characters';
      }
      if (f.name === 'mobile' && form.mobile && form.mobile.replace(/[^\d]/g, '').length < 10) {
        errs.mobile = 'Enter a valid 10-digit mobile number';
      }
    });
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const res = register({ ...form, role: type });
    if (!res.success) {
      setSubmitError(res.error);
      return;
    }

    if (type === 'artisan') {
      registerArtisanRecord(res.user);
    }

    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="card text-center max-w-md w-full shadow-lg">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
          <p className="text-gray-500 mb-4">Your {type} account ({form.email}) has been saved. Redirecting to login...</p>
          <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <BarChart3 size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">Rural<span className="text-purple-600">ERP</span></span>
          </Link>
          <h1 className={`text-2xl font-bold ${config.color}`}>{config.title}</h1>
        </div>
        <div className="card shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            {config.fields.map(field => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    className="input-field"
                    value={form[field.name] || ''}
                    onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    className="input-field resize-none"
                    rows={3}
                    placeholder={field.placeholder}
                    value={form[field.name] || ''}
                    onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                  />
                ) : (
                  <input
                    className="input-field"
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.name] || ''}
                    onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                  />
                )}
                {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
              </div>
            ))}
            {submitError && <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">{submitError}</div>}
            <button type="submit" className="btn-primary w-full py-3 mt-2">Create Account</button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account? <Link to="/login" className="text-purple-600 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
        <p className="text-center mt-4"><Link to="/register" className="text-sm text-gray-500 hover:text-purple-600">← Back to account types</Link></p>
      </div>
    </div>
  );
}
