import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/' },
    { icon: 'group', label: 'Students', path: '/students' },
    { icon: 'account_balance_wallet', label: 'Wallet', path: '/add-funds' },
    { icon: 'bar_chart', label: 'Reports', path: '/reports' },
    { icon: 'settings', label: 'Settings', path: '/settings' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen w-full bg-background-light overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-gray-100 h-full">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-black shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Student Pesa</h1>
            <p className="text-xs text-gray-500 font-medium">Parent Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive(item.path)
                  ? 'bg-primary/10 text-green-800 font-semibold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className={`material-symbols-outlined ${isActive(item.path) ? 'fill-current' : ''}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
            <div 
              className="w-10 h-10 rounded-full bg-cover bg-center"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDP1dQfoya9d2SsefVtinKEpsz48FgvFBqleU0QOwMYr_SSC5hpYmhpayhZDtTAqfkiiRFPigTz54hXSjqLaE7qZT5C0DEwPRT6LJnTK6PY3btu_Qj_A_TJmgnNemtXeLziJGrHBxNb7gJ3BS339ThQrpfzv-K9vHantxZDe9wCYzhxQiSVsUSHToA2wneZW2tySjFE9gaeWVo217ivg3ywsXxKsed0xWGW0N63_Vbnq78UJbvYAWuA8RqTpBRla5fn0B0o9l-8s3z")' }}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">Sarah Namuddu</p>
              <p className="text-xs text-gray-500 truncate">Parent Account</p>
            </div>
            <button 
                onClick={handleLogout}
                className="text-gray-400 hover:text-gray-600"
                title="Logout"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-18 px-8 py-4 flex items-center justify-between bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-10">
          <div>
             <h2 className="text-xl font-bold text-gray-900 hidden md:block">
                {menuItems.find(i => isActive(i.path))?.label || 'Overview'}
             </h2>
             <button className="md:hidden text-gray-600">
                <span className="material-symbols-outlined">menu</span>
             </button>
          </div>
         
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 rounded-full bg-gray-50 border-none text-sm w-64 focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-20">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;