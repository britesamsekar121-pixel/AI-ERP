import { NavLink } from 'react-router-dom';
import { X, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Sidebar({ links, open, onClose, role }) {
  const roleColors = {
    admin: 'from-purple-700 to-purple-900',
    artisan: 'from-green-700 to-green-900',
    buyer: 'from-blue-700 to-blue-900',
    supplier: 'from-orange-600 to-orange-800',
  };
  const gradient = roleColors[role] || roleColors.admin;

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        {/* Logo */}
        <div className={`bg-gradient-to-br ${gradient} p-5 flex items-center justify-between`}>
          <div>
            <div className="text-white font-bold text-lg leading-tight">RuralERP</div>
            <div className="text-white/75 text-xs capitalize">{role} Portal</div>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/80 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {links.map(({ to, icon: Icon, label, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to.split('/').length <= 2}
              onClick={onClose}
              className={({ isActive }) => `sidebar-link justify-between ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon size={18} className="flex-shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              {badge ? (
                <span className="px-2 py-0.5 text-xs rounded-full bg-purple-100 text-purple-700 font-semibold">
                  {badge}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-100 space-y-2">
          <Link to="/" className="sidebar-link sidebar-link-inactive text-xs">
            <Home size={16} /> Back to Landing Page
          </Link>
          <div className="text-xs text-gray-400 text-center">RuralERP Ecosystem v1.0</div>
        </div>
      </aside>
    </>
  );
}
