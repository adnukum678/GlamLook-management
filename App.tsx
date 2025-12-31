
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  LogOut, 
  User as UserIcon,
  Bell,
  Settings as SettingsIcon,
  Truck
} from 'lucide-react';
import { User, Role, StoreSettings } from './types';
import { db } from './db';
import CheckoutPage from './components/Checkout/CheckoutPage';
import InventoryPage from './components/Inventory/InventoryPage';
import DashboardPage from './components/Dashboard/DashboardPage';
import LoginPage from './components/Auth/LoginPage';
import PurchasePage from './components/Purchase/PurchasePage';
import EmployeesPage from './components/Staff/EmployeesPage';
import SettingsPage from './components/Settings/SettingsPage';

const SidebarItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-red-600 text-white shadow-md' 
        : 'text-gray-600 hover:bg-red-50 hover:text-red-600'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<StoreSettings>(db.getSettings());
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Basic auth check
    if (!currentUser && location.pathname !== '/login') {
      navigate('/login');
    }
    
    const refreshSettings = () => setSettings(db.getSettings());
    
    // Listen for cross-tab or manual DB setting changes
    window.addEventListener('storage', refreshSettings);
    refreshSettings(); // Initial refresh

    return () => window.removeEventListener('storage', refreshSettings);
  }, [currentUser, location.pathname, navigate]);

  if (!currentUser && location.pathname !== '/login') {
    return null;
  }

  if (location.pathname === '/login') {
    return <LoginPage onLogin={(user) => {
      setCurrentUser(user);
      navigate('/');
    }} />;
  }

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col no-print">
        <div className="p-6">
          <div className="flex items-center space-x-3">
            {settings.logo ? (
              <img src={settings.logo} alt="Logo" className="w-10 h-10 rounded-lg object-cover shadow-sm shrink-0" />
            ) : (
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-xl">AG</span>
              </div>
            )}
            <div className="flex flex-col flex-1 min-w-0">
              <h1 className="text-lg font-black text-gray-900 tracking-tighter leading-tight break-words">
                {settings.storeName}
              </h1>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest truncate">{settings.storeNativeName}</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={location.pathname === '/'} 
            onClick={() => navigate('/')} 
          />
          <SidebarItem 
            icon={<ShoppingCart size={20} />} 
            label="Checkout" 
            active={location.pathname === '/checkout'} 
            onClick={() => navigate('/checkout')} 
          />
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Inventory" 
            active={location.pathname === '/inventory'} 
            onClick={() => navigate('/inventory')} 
          />
          {(currentUser?.role === Role.ADMIN || currentUser?.role === Role.MANAGER) && (
            <SidebarItem 
              icon={<Truck size={20} />} 
              label="Purchases" 
              active={location.pathname === '/purchases'} 
              onClick={() => navigate('/purchases')} 
            />
          )}
          {(currentUser?.role === Role.ADMIN || currentUser?.role === Role.MANAGER) && (
            <SidebarItem 
              icon={<BarChart3 size={20} />} 
              label="Reports" 
              active={location.pathname === '/reports'} 
              onClick={() => navigate('/reports')} 
            />
          )}
          {currentUser?.role === Role.ADMIN && (
            <SidebarItem 
              icon={<Users size={20} />} 
              label="Employees" 
              active={location.pathname === '/employees'} 
              onClick={() => navigate('/employees')} 
            />
          )}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4 p-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
               <UserIcon size={24} className="text-gray-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{currentUser?.name}</p>
              <p className="text-xs text-gray-500 truncate">{currentUser?.role}</p>
            </div>
            <button onClick={() => navigate('/settings')} className={`p-2 transition-colors ${location.pathname === '/settings' ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}>
              <SettingsIcon size={18} />
            </button>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-10 no-print shrink-0">
          <h2 className="text-lg font-bold text-gray-800 truncate pr-4">
            {location.pathname === '/' && `${settings.storeName} Dashboard`}
            {location.pathname === '/checkout' && 'Point of Sale'}
            {location.pathname === '/inventory' && 'Inventory Management'}
            {location.pathname === '/purchases' && 'Purchase Management'}
            {location.pathname === '/reports' && 'Analytics & Reports'}
            {location.pathname === '/employees' && 'Staff Management'}
            {location.pathname === '/settings' && 'System Configuration'}
          </h2>
          <div className="flex items-center space-x-4 shrink-0">
             <button className="relative p-2 text-gray-500 hover:text-gray-700">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
             </button>
             <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
             <div className="text-sm font-medium text-gray-500 hidden lg:block">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-gray-50">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/purchases" element={<PurchasePage />} />
            <Route path="/reports" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
