import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export function Landing() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-white selection:text-black flex flex-col">
            {/* Nav */}
            <nav className="border-b border-zinc-900 px-6 lg:px-12 py-6 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full" />
                    <span className="text-xl font-bold tracking-tight text-white">Estate<span className="text-zinc-500 font-light">AGENT</span></span>
                </div>
                <div className="flex items-center gap-6">
                    <Link to="/login" className="text-sm font-medium hover:text-zinc-300 transition-colors">Sign In</Link>
                    <Link to="/register" className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors">Apply Now</Link>
                </div>
            </nav>

            {/* Hero */}
            <main className="flex-1 flex flex-col">
                <section className="relative px-6 lg:px-12 py-24 lg:py-40 flex flex-col items-center text-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop" alt="Luxury Home" className="w-full h-full object-cover opacity-20" />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
                    </div>
                    
                    <div className="relative z-10 max-w-4xl mx-auto">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <span className="border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-zinc-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
                                Exclusive Network
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-light tracking-tight mb-6 leading-[1.1]">
                                Elevate Your <br/><span className="font-medium">Real Estate Career</span>
                            </h1>
                            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                                Join the world's most exclusive network of luxury estate representatives. Access premium clientele, manage high-end portfolios, and close deals with our cutting-edge platform.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Link to="/register" className="bg-white text-black px-8 py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
                                    Start Your Application <ArrowRight size={16} />
                                </Link>
                                <Link to="/login" className="bg-zinc-900 border border-zinc-800 text-white px-8 py-4 rounded-full text-sm font-medium flex items-center justify-center hover:bg-zinc-800 transition-colors">
                                    Agent Login
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="bg-zinc-950 px-6 lg:px-12 py-24 border-t border-zinc-900">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-white">
                                <TrendingUp size={24} />
                            </div>
                            <h3 className="text-xl font-medium mb-3">Premium Portfolios</h3>
                            <p className="text-zinc-500 font-light leading-relaxed">Gain exclusive access to list and manage multi-million dollar properties in prime global locations.</p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-white">
                                <Users size={24} />
                            </div>
                            <h3 className="text-xl font-medium mb-3">Elite Clientele</h3>
                            <p className="text-zinc-500 font-light leading-relaxed">Connect directly with pre-vetted, high-net-worth buyers through our secure voice and video platform.</p>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-white">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-xl font-medium mb-3">Full Autonomy</h3>
                            <p className="text-zinc-500 font-light leading-relaxed">Complete control over your listings and communications, backed by rigorous administrative support.</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-zinc-900 py-8 px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-950">
                <div className="flex items-center gap-2 opacity-50">
                    <img src="/logo-new.png" alt="Logo" className="w-6 h-6 rounded-full" />
                    <span className="text-sm font-bold tracking-tight text-white">ESTATE<span className="text-zinc-500 font-light">AGENT</span></span>
                </div>
                <p className="text-xs text-zinc-600">&copy; 2026 Estate Agent Network. All rights reserved.</p>
            </footer>
        </div>
    );
}
