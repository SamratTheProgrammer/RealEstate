import { Link } from 'react-router-dom';
import { Award, Globe, Users } from 'lucide-react';

export function About() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
            {/* Nav */}
            <nav className="border-b border-zinc-900 px-6 lg:px-12 py-6 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-2">
                    <img src="/logo-new.png" alt="Logo" className="w-8 h-8 rounded-full" />
                    <span className="text-xl font-bold tracking-tight text-white">ESTATE<span className="text-zinc-500 font-light">AGENT</span></span>
                </Link>
                <div className="flex items-center gap-6">
                    <Link to="/login" className="text-sm font-medium hover:text-zinc-300 transition-colors">Sign In</Link>
                    <Link to="/register" className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors">Apply Now</Link>
                </div>
            </nav>

            {/* Content */}
            <main className="flex-1 max-w-5xl mx-auto px-6 py-20 w-full">
                <div className="mb-16">
                    <h1 className="text-4xl lg:text-6xl font-light mb-6">About The <span className="font-medium">Network</span></h1>
                    <p className="text-xl text-zinc-400 font-light max-w-3xl leading-relaxed">
                        We represent the pinnacle of luxury real estate representation. Our agent network is a carefully curated group of the most successful property advisors worldwide.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h2 className="text-2xl font-medium mb-4">Our Vision</h2>
                        <p className="text-zinc-400 leading-relaxed font-light mb-6">
                            We believe that high-end real estate requires more than just marketing; it requires an intricate understanding of the global elite's lifestyle, architectural significance, and absolute discretion.
                        </p>
                        <p className="text-zinc-400 leading-relaxed font-light">
                            Our platform empowers independent luxury agents with enterprise-grade tools, granting them the ability to effortlessly manage multi-million dollar portfolios from their secure digital dashboard.
                        </p>
                    </div>
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900">
                        <img 
                            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1200&auto=format&fit=crop" 
                            alt="Luxury Architecture" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
                        <Award className="w-10 h-10 text-white mb-6" />
                        <h3 className="text-xl font-medium mb-3">Excellence</h3>
                        <p className="text-zinc-400 text-sm font-light leading-relaxed">Only the top 1% of agents are approved for our network, ensuring an unparalleled standard of quality.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
                        <Globe className="w-10 h-10 text-white mb-6" />
                        <h3 className="text-xl font-medium mb-3">Global Reach</h3>
                        <p className="text-zinc-400 text-sm font-light leading-relaxed">Instantly distribute your listings to a global audience of high-net-worth individuals and investors.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
                        <Users className="w-10 h-10 text-white mb-6" />
                        <h3 className="text-xl font-medium mb-3">Client Management</h3>
                        <p className="text-zinc-400 text-sm font-light leading-relaxed">Communicate seamlessly with prospective buyers via integrated chat and encrypted video calls.</p>
                    </div>
                </div>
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
