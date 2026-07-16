import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Bell } from "lucide-react";

export function Navbar() {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();

    const isDarkNav = scrolled || location.pathname !== "/";

    // Helper for hash links on the home page
    const getHref = (hash: string) => {
        if (location.pathname === "/") return hash;
        return `/${hash}`;
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed z-50 flex items-center justify-between left-1/2 -translate-x-1/2 transition-all duration-500 p-4 ${isDarkNav ? "lg:w-5xl w-[calc(100vw-14px)] bg-white/60 backdrop-blur-2xl rounded-full mt-4 pl-6 shadow" : "md:px-16 lg:px-24 xl:px-32 w-full"}`}>
                <a href={getHref("#home")} className="flex items-center gap-2">
                    <img src="/logo-new.png" alt="Logo" className={`w-8 h-8 rounded-full transition-all duration-500 ${isDarkNav ? "invert" : ""}`} />
                    <span className={`text-xl font-bold tracking-tight transition-colors duration-500 ${isDarkNav ? "text-zinc-900" : "text-white"}`}>Estate</span>
                </a>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-6 md:gap-10 text-sm">
                    <a href={getHref("#home")} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Home</a>
                    <a href={getHref("#about")} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>About Us</a>
                    <Link to="/properties" className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Properties</Link>
                    <a href={getHref("#services")} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Services</a>
                    <a href={getHref("#contact")} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Contact</a>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <button className={`relative p-2 rounded-full transition-colors ${isDarkNav ? "text-zinc-600 hover:bg-zinc-100" : "text-zinc-200 hover:bg-white/10"}`}>
                                <Bell size={20} />
                                <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="relative group hidden md:block">
                                <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center font-medium cursor-pointer">
                                    {user.photoUrl ? (
                                        <img src={user.photoUrl} alt="Profile" className="w-full h-full rounded-full object-cover" />
                                    ) : (
                                        user.name?.charAt(0).toUpperCase() || "U"
                                    )}
                                </div>
                                
                                {/* Dropdown Menu */}
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-zinc-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right scale-95 group-hover:scale-100 z-50 overflow-hidden">
                                    <div className="p-3 border-b border-zinc-100">
                                        <p className="text-sm font-semibold text-zinc-900 truncate">{user.name}</p>
                                        <p className="text-xs text-zinc-500 truncate">{user.email}</p>
                                    </div>
                                    <div className="p-1.5 flex flex-col">
                                        <Link to="/dashboard" className="px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 rounded-lg transition-colors text-left flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
                                            Dashboard
                                        </Link>
                                        <Link to="/profile" className="px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 rounded-lg transition-colors text-left flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                            Account Settings
                                        </Link>
                                        <button onClick={logout} className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left flex items-center gap-2 mt-1 border-t border-zinc-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className={`hidden md:flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500 ${isDarkNav ? "bg-zinc-900 text-white hover:bg-zinc-800" : "bg-white text-zinc-900 hover:bg-zinc-200"}`}>
                            Get Started
                        </Link>
                    )}

                    <button onClick={() => setMobileOpen(true)} className={`md:hidden p-2 rounded-md aspect-square font-medium transition cursor-pointer ${isDarkNav ? "text-zinc-800" : "text-white"}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" />
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`${mobileOpen ? 'max-md:w-full' : 'max-md:w-0'} md:hidden max-md:fixed max-md:top-0 max-md:z-50 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-full max-md:bg-white/5 max-md:backdrop-blur max-md:flex-col max-md:justify-center flex items-center gap-6 md:gap-10 text-sm`}>
                <a href={getHref("#home")} onClick={() => { setMobileOpen(false) }} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Home</a>
                <a href={getHref("#about")} onClick={() => { setMobileOpen(false) }} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>About Us</a>
                <Link to="/properties" onClick={() => { setMobileOpen(false) }} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Properties</Link>
                <a href={getHref("#services")} onClick={() => { setMobileOpen(false) }} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Services</a>
                <a href={getHref("#contact")} onClick={() => { setMobileOpen(false) }} className={`transition-colors duration-500 ${isDarkNav ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:text-white/90"}`}>Contact</a>

                <button onClick={() => setMobileOpen(false)} className="md:hidden bg-white text-zinc-800 p-2 rounded-md aspect-square font-medium transition cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>
        </>
    );
}
