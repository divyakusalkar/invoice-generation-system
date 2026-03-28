import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Sidebar navigation component
 */
const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Estimate Dashboard', icon: '📊' },
    { path: '/invoices', label: 'Invoice Dashboard', icon: '📄' }
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white min-h-screen p-6 shadow-lg">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Invoice System</h1>
        <p className="text-blue-200 text-sm">Automatic Invoice Generation</p>
      </div>

      <nav className="space-y-2">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.path)
                ? 'bg-white text-blue-700 font-semibold shadow-md'
                : 'hover:bg-blue-700 text-blue-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-blue-500">
        <p className="text-xs text-blue-200 text-center">
          © 2026 Invoice Generation System
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
