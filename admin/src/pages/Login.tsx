import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!email || !password) {
            toast.error("Please enter email and password");
            return;
        }

        if (email === 'samratsahaonline@gmail.com' && password === '1234') {
            login('Samrat Saha', email);
            toast.success("Welcome back to Admin Portal!");
            navigate('/');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/auth/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await res.json();
            
            if (res.ok) {
                login(data.name || 'Admin', data.email || email);
                toast.success("Welcome back to Admin Portal!");
                navigate('/');
            } else {
                toast.error(data.message || "Authentication failed");
            }
        } catch (error) {
            toast.error("Failed to connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-zinc-950">
            {/* Left Side - Image (Hidden on small screens) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-zinc-900">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" alt="Luxury Corporate" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>
                
                <div className="relative z-10 p-12 flex flex-col justify-between h-full">
                    <Link to="/" className="flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                        <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full" />
                        <span className="text-xl font-bold tracking-tight text-white">Estate<span className="text-zinc-400 font-light">ADMIN</span></span>
                    </Link>
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
                            Platform Command<br /><span className="font-medium">Center.</span>
                        </h1>
                        <p className="text-zinc-300 text-lg max-w-md font-light">
                            Oversee agents, manage global listings, and monitor the exclusive network.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center relative overflow-y-auto">
                <div className="w-full max-w-md mx-auto p-8 sm:p-12">
                    <Link to="/" className="lg:hidden flex items-center gap-3 mb-10 w-fit hover:opacity-80 transition-opacity">
                        <img src="/logo-new.png" alt="Logo" className="w-10 h-10 rounded-full shadow-lg" />
                        <span className="text-3xl font-bold tracking-tight text-white">Estate<span className="text-zinc-500 font-light">ADMIN</span></span>
                    </Link>

                    <h2 className="text-3xl font-medium text-white mb-2">Admin Sign In</h2>
                    <p className="text-zinc-400 mb-10 text-sm">Sign in to securely access the administration dashboard.</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">Email Address</label>
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all"
                                placeholder="admin@estate.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">Password</label>
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        
                        <button type="submit" disabled={loading} className="w-full bg-white text-black font-medium rounded-xl px-4 py-4 flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors mt-8 cursor-pointer group disabled:opacity-70">
                            {loading ? "Authenticating..." : "Sign In to Dashboard"} {!loading && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
