import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, 
    Building2, 
    Users, 
    Settings, 
    LogOut,
    Bell,
    Search,
    Menu,
    X,
    ShieldAlert
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/properties', label: 'Properties', icon: Building2 },
    { path: '/users', label: 'Users', icon: Users },
    { path: '/agents', label: 'Agents', icon: ShieldAlert },
    { path: '/settings', label: 'Settings', icon: Settings },
];

export function AdminLayout() {
    const { isAuthenticated, logout, user } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-zinc-50 flex">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed top-0 left-0 z-50 h-screen bg-zinc-950 text-white flex flex-col transition-all duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                ${isExpanded ? 'w-64' : 'w-20'}
            `}>
                <div className="h-20 flex items-center px-4 border-b border-zinc-800/50 justify-between">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full flex-shrink-0" />
                        {isExpanded && <span className="text-xl font-semibold tracking-tight whitespace-nowrap">Admin<span className="text-zinc-500">Portal</span></span>}
                    </div>
                    <button className="hidden lg:block text-zinc-400 hover:text-white" onClick={() => setIsExpanded(!isExpanded)}>
                        <Menu size={20} />
                    </button>
                    <button className="ml-auto lg:hidden text-zinc-400" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-8 px-3 flex flex-col gap-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={`
                                    flex items-center ${isExpanded ? 'gap-3 px-4' : 'justify-center'} py-3 rounded-xl transition-all duration-200
                                    ${isActive ? 'bg-white text-zinc-900 font-medium' : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'}
                                `}
                                title={!isExpanded ? item.label : undefined}
                            >
                                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className="flex-shrink-0" />
                                {isExpanded && <span className="whitespace-nowrap">{item.label}</span>}
                            </Link>
                        )
                    })}
                </div>

                <div className="p-4 border-t border-zinc-800/50">
                    <button 
                        onClick={logout}
                        className={`flex items-center ${isExpanded ? 'gap-3 px-4' : 'justify-center'} py-3 w-full rounded-xl text-zinc-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200`}
                        title={!isExpanded ? "Logout" : undefined}
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {isExpanded && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isExpanded ? 'lg:pl-64' : 'lg:pl-20'}`}>
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-zinc-200 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden text-zinc-600" onClick={() => setSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden md:block w-96">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                            <input 
                                type="text" 
                                placeholder="Search anywhere..." 
                                className="w-full bg-zinc-100 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:outline-none transition-shadow"
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4 sm:gap-6">
                        <button className="relative text-zinc-500 hover:text-zinc-900 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-zinc-200"></div>
                        <div className="flex items-center gap-3 cursor-pointer">
                            <div className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center text-white font-medium text-sm">
                                {user?.name ? user.name.substring(0, 2).toUpperCase() : 'AD'}
                            </div>
                            <div className="flex flex-col truncate">
                                <span className="text-sm font-semibold truncate text-zinc-800">{user?.name || 'Admin User'}</span>
                                <p className="text-xs text-zinc-500">{user?.email || 'admin@estate.com'}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 lg:p-10 overflow-x-hidden">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Outlet />
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
