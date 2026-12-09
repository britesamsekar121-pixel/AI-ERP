import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, BarChart3, LogIn, KeyRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../../components/UI';

const DEMO = [
  { role: 'Admin', email: 'admin@ruralerp.com', mobile: '9876543210', color: 'bg-purple-100 text-purple-700' },
  { role: 'Artisan', email: 'artisan@ruralerp.com', mobile: '9876543211', color: 'bg-green-100 text-green-700' },
  { role: 'Buyer', email: 'buyer@ruralerp.com', mobile: '9876543212', color: 'bg-blue-100 text-blue-700' },
  { role: 'Supplier', email: 'supplier@ruralerp.com', mobile: '9876543213', color: 'bg-orange-100 text-orange-700' },
];

const ROLE_ROUTES = { admin: '/admin', artisan: '/artisan', buyer: '/buyer', supplier: '/supplier' };

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetId, setResetId] = useState('');
  const [resetMsg, setResetMsg] = useState(null);
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password) {
      setError('Please enter your email/mobile and password');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) navigate(ROLE_ROUTES[result.user.role] || '/');
    else setError(result.error);
  };

  const quickLogin = (email) => {
    setError('');
    setForm({ email, password: '123456' });
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!resetId.trim()) {
      setResetMsg({ type: 'error', text: 'Please enter your registered email or mobile number.' });
      return;
    }
    const res = resetPassword(resetId);
    if (res.success) setResetMsg({ type: 'success', text: res.message });
    else setResetMsg({ type: 'error', text: res.error });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <BarChart3 size={22} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-gray-900">Rural<span className="text-purple-600">ERP</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in with email or mobile number</p>
        </div>

        <div className="card shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email or Mobile Number</label>
              <input
                className="input-field"
                type="text"
                placeholder="e.g. artisan@ruralerp.com or 9876543211"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  className="input-field pr-10"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => { setResetMsg(null); setResetId(''); setForgotOpen(true); }}
                className="text-sm text-purple-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            {error && <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">{error}</div>}
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><LogIn size={18} /> Sign In</>}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Don't have an account? <Link to="/register" className="text-purple-600 font-medium hover:underline">Register here</Link>
          </p>
        </div>

        {/* Demo Login Guide */}
        <div className="mt-6 card shadow-sm">
          <p className="text-sm font-semibold text-gray-700 mb-1 flex items-center gap-2">
            <span className="w-5 h-5 bg-yellow-100 text-yellow-700 rounded-full flex items-center justify-center text-xs font-bold">!</span>
            Demo Login Guide (Password: <code className="bg-gray-100 px-1.5 py-0.5 rounded">123456</code>)
          </p>
          <p className="text-xs text-gray-400 mb-3">Click any role below to auto-fill credentials, then click Sign In.</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO.map(d => (
              <button
                key={d.role}
                type="button"
                onClick={() => quickLogin(d.email)}
                className={`${d.color} text-xs font-medium px-3 py-2 rounded-lg hover:opacity-85 transition-opacity text-left`}
              >
                <div className="font-semibold">{d.role}</div>
                <div className="opacity-80 truncate">{d.email}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Modal open={forgotOpen} onClose={() => setForgotOpen(false)} title="Reset Password">
        <form onSubmit={handleReset} className="space-y-4">
          <p className="text-sm text-gray-600">Enter your registered email address or 10-digit mobile number to recover access.</p>
          <input
            className="input-field"
            placeholder="Email or mobile number"
            value={resetId}
            onChange={e => setResetId(e.target.value)}
          />
          {resetMsg && (
            <div className={`text-sm px-4 py-3 rounded-xl ${resetMsg.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
              {resetMsg.text}
            </div>
          )}
          <div className="flex gap-3">
            <button type="button" onClick={() => setForgotOpen(false)} className="btn-secondary flex-1">Close</button>
            <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
              <KeyRound size={16} /> Send Reset Link
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
