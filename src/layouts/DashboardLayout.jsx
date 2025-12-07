import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, FileText, Settings, LogOut, Sun, MessageSquare, Menu, X, Bell, CreditCard, Calendar, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ to, icon: Icon, children }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                    ? 'bg-primary-50 text-primary-600 font-bold shadow-sm'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`
            }
        >
            <Icon size={20} />
            <span>{children}</span>
        </NavLink>
    );
};

const DashboardLayout = ({ role = 'user' }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const adminLinks = [
        { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
        { to: '/admin/students', icon: Users, label: 'Students' },
        { to: '/admin/applications', icon: FileText, label: 'Applications' },
        { to: '/admin/messages', icon: MessageSquare, label: 'Messages' },
        { to: '/admin/payments', icon: CreditCard, label: 'Payments' },
        { to: '/admin/tours', icon: Calendar, label: 'Tours' },
        { to: '/admin/activities', icon: Activity, label: 'Activities' },
    ];

    const userLinks = [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
        { to: '/dashboard/reports', icon: FileText, label: 'Daily Reports' },
        { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
    ];

    const links = role === 'admin' ? adminLinks : userLinks;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar for Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 fixed h-full z-30">
                <div className="p-6">
                    <NavLink to="/" className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary-400 rounded-full text-white">
                            <Sun size={20} className="fill-white" />
                        </div>
                        <span className="font-display font-bold text-xl text-gray-800">Sunny<span className="text-primary-500">Day</span></span>
                    </NavLink>
                </div>

                <div className="flex-1 px-4 space-y-2 overflow-y-auto">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4 mt-4">Menu</div>
                    {links.map((link) => (
                        <SidebarLink key={link.to} to={link.to} icon={link.icon}>
                            {link.label}
                        </SidebarLink>
                    ))}
                </div>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 mb-4 px-4">
                        <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-bold">
                            {user?.name.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate capitalize">{user?.role}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2 w-full text-red-500 hover:bg-red-50 rounded-xl transition-colors text-sm font-medium"
                    >
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSidebarOpen(false)}
                            className="md:hidden fixed inset-0 bg-black z-40"
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            className="md:hidden fixed inset-y-0 left-0 w-72 bg-white z-50 flex flex-col"
                        >
                            {/* Mobile Sidebar Content - same as desktop mostly */}
                            <div className="p-6 flex justify-between items-center">
                                <span className="font-display font-bold text-xl text-gray-800">Menu</span>
                                <button onClick={() => setSidebarOpen(false)}><X size={24} /></button>
                            </div>
                            <div className="flex-1 px-4 space-y-2">
                                {links.map((link) => (
                                    <SidebarLink key={link.to} to={link.to} icon={link.icon}>
                                        {link.label}
                                    </SidebarLink>
                                ))}
                            </div>
                            <div className="p-4 border-t border-gray-100">
                                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 w-full text-red-500">
                                    <LogOut size={18} /> Sign Out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="flex-1 md:ml-64 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            <Menu size={24} />
                        </button>
                        <h1 className="font-display font-bold text-xl text-gray-800 capitalize">
                            {links.find(l => l.to === location.pathname)?.label || 'Dashboard'}
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-full transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6 md:p-8 flex-1 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
