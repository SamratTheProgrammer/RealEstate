import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useGoogleLogin } from '@react-oauth/google';

type ViewType = 'login' | 'register' | 'forgot';

export function Login() {
    const [view, setView] = useState<ViewType>('login');
    const role = 'agent';
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                setLoading(true);
                const res = await fetch(`http://localhost:5000/api/auth/google`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ accessToken: tokenResponse.access_token, role })
                });
                const data = await res.json();
                if (res.ok) {
                    login({
                        id: data._id,
                        name: data.name,
                        email: data.email,
                        photoUrl: data.avatar
                    });
                    toast.success("Successfully logged in with Google!");
                    navigate('/');
                } else {
                    toast.error(data.message || "Google authentication failed");
                }
            } catch (error) {
                toast.error("Failed to connect to server");
            } finally {
                setLoading(false);
            }
        },
        onError: () => toast.error('Google Login Failed')
    });

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (view === 'forgot') {
            toast.success("Password reset link sent to your email!");
            setView('login');
            return;
        }

        setLoading(true);

        try {
            const endpoint = view === 'login' ? `/api/auth/${role}/login` : `/api/auth/${role}/register`;
            const body = view === 'login' ? { email, password } : { name, email, password };

            const res = await fetch(`http://localhost:5000${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            const data = await res.json();

            if (res.ok) {
                login({
                    id: data._id,
                    name: data.name,
                    email: data.email,
                    photoUrl: data.avatar
                });
                toast.success(view === 'login' ? "Successfully logged in!" : "Account created successfully!");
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
                <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2000&auto=format&fit=crop" alt="Luxury Real Estate Agent" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>

                <div className="relative z-10 p-12 flex flex-col justify-between h-full">
                    <Link to="/" className="flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                        <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full" />
                        <span className="text-xl font-bold tracking-tight text-white">Estate<span className="text-zinc-500 font-light">Agent</span></span>
                    </Link>
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
                            Elevate your<br /><span className="font-medium">real estate career.</span>
                        </h1>
                        <p className="text-zinc-300 text-lg max-w-md font-light">
                            Access premium clientele, manage high-end portfolios, and close deals with our cutting-edge platform.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center relative overflow-y-auto py-12">
                <div className="w-full max-w-md mx-auto p-8 sm:p-12 relative">
                    <Link to="/" className="lg:hidden flex items-center gap-3 mb-10 w-fit hover:opacity-80 transition-opacity">
                        <img src="/logo-new.png" alt="Logo" className="w-10 h-10 rounded-full shadow-lg" />
                        <span className="text-3xl font-bold tracking-tight text-white">Estate<span className="text-zinc-500 font-light">Agent</span></span>
                    </Link>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={view}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <h2 className="text-3xl font-medium text-white mb-2">
                                {view === 'forgot' ? "Reset password" : view === 'login' ? "Agent Portal" : "Apply as an Agent"}
                            </h2>
                            <p className="text-zinc-400 mb-10 text-sm">
                                {view === 'forgot' ? "Enter your email and we'll send you a link to reset your password." : view === 'login' ? "Enter your credentials to access your dashboard." : "Sign up to join our exclusive network of agents."}
                            </p>

                            {view !== 'forgot' && (
                                <>
                                    <button type="button" onClick={() => handleGoogleLogin()} className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-100 text-zinc-900 px-4 py-3.5 rounded-xl font-medium transition-colors mb-6 cursor-pointer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                        </svg>
                                        Continue with Google
                                    </button>

                                    <div className="relative flex items-center mb-8">
                                        <div className="flex-grow border-t border-zinc-800"></div>
                                        <span className="flex-shrink-0 mx-4 text-xs text-zinc-500 uppercase tracking-widest">or</span>
                                        <div className="flex-grow border-t border-zinc-800"></div>
                                    </div>
                                </>
                            )}

                            <form onSubmit={handleAuth} className="space-y-5">
                                {view === 'register' && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <label className="block text-sm font-medium text-zinc-300 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all"
                                            placeholder="Agent Name"
                                        />
                                    </motion.div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-zinc-300 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all"
                                        placeholder="agent@example.com"
                                    />
                                </div>
                                {view !== 'forgot' && (
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="block text-sm font-medium text-zinc-300">Password</label>
                                            {view === 'login' && (
                                                <button type="button" onClick={() => setView('forgot')} className="text-xs text-white hover:underline cursor-pointer">
                                                    Forgot password?
                                                </button>
                                            )}
                                        </div>
                                        <input 
                                            type="password" 
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                )}

                                <button type="submit" disabled={loading} className="w-full bg-white text-black font-medium rounded-xl px-4 py-4 flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors mt-8 cursor-pointer disabled:opacity-70">
                                    {view === 'forgot' ? "Send Reset Link" : loading ? "Please wait..." : (view === 'login' ? "Sign In" : "Submit Application")} {!loading && view !== 'forgot' && <ArrowRight size={18} />}
                                </button>
                            </form>

                            <div className="mt-10 text-center text-sm text-zinc-400">
                                {view === 'forgot' ? (
                                    <button onClick={() => setView('login')} className="text-white hover:underline font-medium cursor-pointer">
                                        Back to Sign in
                                    </button>
                                ) : (
                                    <>
                                        {view === 'login' ? "Not an agent yet? " : "Already registered? "}
                                        <button 
                                            onClick={() => setView(view === 'login' ? 'register' : 'login')} 
                                            className="text-white hover:underline font-medium cursor-pointer"
                                        >
                                            {view === 'login' ? "Apply now" : "Sign in"}
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
