import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../common/Logo';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/items', label: 'Inventory', icon: '📦' },
  { path: '/clients', label: 'Clients', icon: '👥' },
  { path: '/orders', label: 'Orders', icon: '📋' },
  { path: '/reports', label: 'Reports', icon: '📈' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
];

export default function Sidebar({ isOpen }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isOpen) {
    return null;
  }

  return (
    <aside className="w-64 bg-gray-800 dark:bg-gray-100 min-h-screen flex flex-col transition-all">
      <div className="p-6 border-b border-gray-700 dark:border-gray-200">
        <Logo showText={true} />
      </div>

      <div className="flex-1 px-4 py-6">
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-wider mb-4 px-4">
          MENU
        </h3>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-4 py-3 text-gray-300 dark:text-gray-700 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-gray-700 dark:bg-gray-200 text-white dark:text-gray-900'
                  : 'hover:bg-gray-700 dark:hover:bg-gray-200 hover:text-white dark:hover:text-gray-900'
              }`}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-700 dark:border-gray-200">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <div className="w-10 h-10 bg-gray-600 dark:bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white dark:text-gray-900 font-bold text-lg">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white dark:text-gray-900 font-medium text-sm truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-gray-400 dark:text-gray-600 text-xs truncate">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-gray-900 p-2 rounded-lg transition-colors flex-shrink-0"
            aria-label="Logout"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
