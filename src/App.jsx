import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './modules/Authentication/LoginPage';
import RegisterSelectPage from './modules/Authentication/RegisterSelectPage';
import RegisterFormPage from './modules/Authentication/RegisterFormPage';
import AdminDashboard from './dashboards/AdminDashboard';
import ArtisanDashboard from './dashboards/ArtisanDashboard';
import BuyerDashboard from './dashboards/BuyerDashboard';
import SupplierDashboard from './dashboards/SupplierDashboard';
import Marketplace from './modules/Marketplace/Marketplace';
import { BarChart3, ShoppingCart, ArrowLeft } from 'lucide-react';

function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={`/${user.role}`} replace />;
  }
  return children;
}

function PublicMarketplacePage() {
  const { cart } = useApp();
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
                <BarChart3 size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">Rural<span className="text-purple-600">ERP</span></span>
            </Link>
            <Link to="/" className="hidden sm:inline-flex items-center gap-1 text-sm text-gray-500 hover:text-purple-600">
              <ArrowLeft size={14} /> Home
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={user?.role === 'buyer' ? '/buyer/cart' : '/login'}
              className="relative flex items-center gap-2 btn-secondary py-2 px-4 text-sm"
            >
              <ShoppingCart size={16} />
              <span>Cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
            </Link>
            {user ? (
              <Link to={`/${user.role}`} className="btn-primary py-2 px-4 text-sm">
                My Dashboard
              </Link>
            ) : (
              <Link to="/login" className="btn-primary py-2 px-4 text-sm">
                Login to Checkout
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <Marketplace />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterSelectPage />} />
            <Route path="/register/:type" element={<RegisterFormPage />} />
            <Route path="/marketplace" element={<PublicMarketplacePage />} />

            <Route
              path="/admin/*"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/artisan/*"
              element={
                <ProtectedRoute allowedRole="artisan">
                  <ArtisanDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/*"
              element={
                <ProtectedRoute allowedRole="buyer">
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/supplier/*"
              element={
                <ProtectedRoute allowedRole="supplier">
                  <SupplierDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
