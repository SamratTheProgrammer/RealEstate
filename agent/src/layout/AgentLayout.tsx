import { useState } from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Home, Settings, LogOut, Bell, Menu, X } from 'lucide-react';

export function AgentLayout() {
    const { agent, logout } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);

    if (!agent) {
        return <Navigate to="/login" replace />;
    }



    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Customers & Chats', href: '/dashboard/customers', icon: Users },
        { name: 'My Properties', href: '/dashboard/properties', icon: Home },
        { name: 'Profile Settings', href: '/dashboard/profile', icon: Settings },
    ];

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
            <div className={`bg-zinc-950 text-white flex flex-col fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                ${isExpanded ? 'w-64' : 'w-20'}
            `}>
                <div className="h-20 flex items-center px-4 border-b border-zinc-900 justify-between">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full flex-shrink-0" />
                        {isExpanded && <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">Estate<span className="text-zinc-500 font-light">AGENT</span></span>}
                    </div>
                    <button className="hidden lg:block text-zinc-400 hover:text-white" onClick={() => setIsExpanded(!isExpanded)}>
                        <Menu size={20} />
                    </button>
                    <button className="lg:hidden text-zinc-400" onClick={() => setSidebarOpen(false)}>
                        <X size={20} />
                    </button>
                </div>
                
                <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center ${isExpanded ? 'gap-3 px-4' : 'justify-center'} py-3 rounded-xl text-sm font-medium transition-colors ${
                                    isActive ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                                }`}
                                title={!isExpanded ? item.name : undefined}
                            >
                                <Icon size={20} className="flex-shrink-0" />
                                {isExpanded && <span className="whitespace-nowrap">{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-zinc-900 overflow-hidden">
                    {isExpanded && (
                        <div className="flex justify-between items-center mb-4 px-2">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800 flex-shrink-0">
                                    <img src={agent.avatar} alt="Agent" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col truncate">
                                    <span className="text-sm font-medium truncate">{agent.name}</span>
                                    <span className="text-xs text-zinc-500 truncate">{agent.email}</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <button 
                        onClick={logout}
                        className={`w-full flex items-center ${isExpanded ? 'justify-center gap-2' : 'justify-center'} px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors`}
                        title={!isExpanded ? "Sign Out" : undefined}
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {isExpanded && <span>Sign Out</span>}
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isExpanded ? 'lg:pl-64' : 'lg:pl-20'}`}>
                {/* Topbar */}
                <header className="h-20 bg-zinc-50 flex items-center justify-between px-6 sticky top-0 z-30">
                    <button className="lg:hidden p-2 rounded-md text-zinc-600 hover:bg-zinc-200 transition-colors" onClick={() => setSidebarOpen(true)}>
                        <Menu size={24} />
                    </button>
                    <div className="flex-1 flex justify-end">
                        <button className="relative text-zinc-400 hover:text-zinc-900 transition-colors p-2 rounded-full hover:bg-zinc-200" title="Notifications">
                            <Bell size={22} />
                            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-zinc-50"></span>
                        </button>
                    </div>
                </header>

                <main className="px-8 pb-8 flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
