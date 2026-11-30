import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  ListOrdered, 
  Sparkles, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  Stethoscope,
  Activity,
  CheckCircle2,
  Clock,
  ChevronDown,
  Building2,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { 
    user, 
    clinic, 
    logout, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    loginAsDemo,
    toastMessage 
  } = useClinic();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Appointments', path: '/dashboard/appointments', icon: Calendar },
    { name: 'Patient Queue', path: '/dashboard/queue', icon: ListOrdered },
    { name: 'Patients', path: '/dashboard/patients', icon: Users },
    { name: 'AI Assistant', path: '/dashboard/ai-assistant', icon: Sparkles, badge: 'Gemini' },
    { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/dashboard/patients?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row antialiased">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 transition-all animate-bounce">
          <div className={`px-4 py-3 rounded-xl shadow-2xl border flex items-center gap-3 backdrop-blur-md ${
            toastMessage.type === 'success' ? 'bg-emerald-50/95 border-emerald-300 text-emerald-900' :
            toastMessage.type === 'error' ? 'bg-rose-50/95 border-rose-300 text-rose-900' :
            'bg-blue-50/95 border-blue-300 text-blue-900'
          }`}>
            <span className="font-semibold text-xs md:text-sm">{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0B1528] text-slate-200 border-r border-slate-800 flex-shrink-0">
        {/* Brand */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-white">ClinicFlow</span>
                <span className="text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-400/30">AI</span>
              </div>
              <p className="text-[11px] text-slate-400">Peshawar Health SaaS</p>
            </div>
          </div>
        </div>

        {/* Demo Indicator Pill */}
        <div className="px-5 py-3 bg-slate-900/60 border-b border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-medium text-slate-300">Hackathon Live Demo</span>
          </div>
          <span className="text-[10px] text-slate-400 uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800">PKR</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-white/20 text-white' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Role Switcher for Hackathon Judges */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/40">
          <div className="relative">
            <button
              onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs text-slate-300 border border-slate-700/60 transition"
            >
              <div className="flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Role: <strong className="text-white capitalize">{user?.role || 'Guest'}</strong></span>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {roleSwitcherOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-slate-800 border border-slate-700 rounded-lg shadow-xl p-1 z-30">
                <p className="text-[10px] text-slate-400 px-2 py-1 uppercase font-semibold">Switch Persona</p>
                <button
                  onClick={() => { loginAsDemo('admin'); setRoleSwitcherOpen(false); }}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs hover:bg-slate-700 flex items-center justify-between ${user?.role === 'admin' ? 'text-blue-400 font-medium' : 'text-slate-300'}`}
                >
                  <span>Admin (Full Access)</span>
                  {user?.role === 'admin' && <CheckCircle2 className="w-3 h-3" />}
                </button>
                <button
                  onClick={() => { loginAsDemo('doctor'); setRoleSwitcherOpen(false); }}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs hover:bg-slate-700 flex items-center justify-between ${user?.role === 'doctor' ? 'text-blue-400 font-medium' : 'text-slate-300'}`}
                >
                  <span>Doctor (Clinical View)</span>
                  {user?.role === 'doctor' && <CheckCircle2 className="w-3 h-3" />}
                </button>
                <button
                  onClick={() => { loginAsDemo('receptionist'); setRoleSwitcherOpen(false); }}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs hover:bg-slate-700 flex items-center justify-between ${user?.role === 'receptionist' ? 'text-blue-400 font-medium' : 'text-slate-300'}`}
                >
                  <span>Receptionist (Queue & Desk)</span>
                  {user?.role === 'receptionist' && <CheckCircle2 className="w-3 h-3" />}
                </button>
              </div>
            )}
          </div>

          {/* Current User Card */}
          <div className="mt-3 flex items-center justify-between pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">{user?.name || 'Staff'}</p>
                <p className="text-[11px] text-slate-400 capitalize">{user?.role || 'Staff'}</p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          {/* Mobile Menu Trigger & Clinic Identifier */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600 hidden sm:block" />
              <div>
                <h1 className="text-sm md:text-base font-semibold text-slate-900 leading-tight">
                  {clinic.name}
                </h1>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  {clinic.city}, Pakistan • Active Branch
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative max-w-xs w-full mx-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search patients, phone, token..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 hover:bg-slate-50 focus:bg-white text-xs pl-9 pr-4 py-2 rounded-xl border border-transparent focus:border-blue-500 focus:outline-none transition"
            />
          </form>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            {/* Live Clock / Date */}
            <div className="hidden xl:flex items-center gap-2 text-xs text-slate-500 font-medium px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{new Date().toLocaleDateString('en-PK', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-40">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-slate-900">Notifications</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                        {unreadCount} new
                      </span>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto mt-2 space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-center py-6 text-xs text-slate-400">No notifications yet.</p>
                    ) : (
                      notifications.slice(0, 6).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-2.5 rounded-xl text-xs cursor-pointer transition flex items-start gap-3 ${
                            notif.read ? 'bg-slate-50 text-slate-600' : 'bg-blue-50/70 border-l-4 border-blue-600 text-slate-900'
                          }`}
                        >
                          <div className="p-1 rounded-lg bg-white shadow-xs text-blue-600 mt-0.5">
                            <Activity className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">{notif.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{notif.message}</p>
                            <span className="text-[10px] text-slate-400 mt-1 block">
                              {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Public Landing Link */}
            <NavLink
              to="/"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition hidden sm:inline-block"
            >
              Public Website
            </NavLink>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0B1528] text-white p-4 border-b border-slate-800 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800"
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="w-full text-left flex items-center gap-3 px-4 py-2 text-rose-400 text-sm font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
