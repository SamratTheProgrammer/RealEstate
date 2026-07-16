import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

export function AboutUs() {
    return (
        <section id="about" className="py-20 md:py-32 px-4 md:px-16 lg:px-24 xl:px-32 w-full bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
                    
                    {/* Left: Image Container */}
                    <div className="w-full lg:w-1/2">
                        <motion.div 
                            className="relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square lg:aspect-[4/5] w-full"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <img 
                                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Our team at Estate Real Estate"
                                className="rounded-[2rem] w-full h-[500px] object-cover shadow-2xl"
                            />
                            {/* Decorative overlay element */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            
                            <motion.div 
                                className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                            >
                                <p className="text-xl font-medium text-zinc-900 leading-tight">
                                    "Redefining the standard of luxury living, one extraordinary property at a time."
                                </p>
                                <p className="text-sm font-semibold text-zinc-500 mt-3">— The Founders</p>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right: Content */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                        <motion.div className="flex items-center gap-1.5 mb-6"
                            initial={{ y: -20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                        >
                            <span className="size-1.5 bg-zinc-900"></span>
                            <span className="text-sm text-zinc-900 font-medium tracking-wide uppercase">
                                About Us
                            </span>
                        </motion.div>

                        <motion.h2 className="text-3xl sm:text-4xl md:text-5xl text-zinc-900 leading-tight font-semibold mb-6"
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                        >
                            A Legacy of Excellence in Luxury Real Estate
                        </motion.h2>

                        <motion.div className="space-y-6 text-lg text-zinc-600 mb-10"
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <p>
                                Founded on the principles of integrity, transparency, and relentless dedication, we have spent over 15 years curating the most prestigious properties across the globe. 
                            </p>
                            <p>
                                We believe that buying or selling a home is more than a transaction—it's a life-changing experience. Our team of seasoned experts provides personalized, discreet, and unparalleled service to buyers, sellers, and investors worldwide.
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <motion.div className="grid grid-cols-2 gap-x-8 gap-y-10 w-full mb-12 py-8 border-y border-zinc-100"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            <div>
                                <h3 className="text-4xl font-semibold text-zinc-900 mb-2">$2B+</h3>
                                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Total Sales Volume</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-semibold text-zinc-900 mb-2">15+</h3>
                                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Years of Experience</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-semibold text-zinc-900 mb-2">500+</h3>
                                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Happy Families</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-semibold text-zinc-900 mb-2">98%</h3>
                                <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Client Retention</p>
                            </div>
                        </motion.div>

                        <motion.button className="flex items-center gap-3 text-sm font-medium text-white bg-zinc-900 px-8 py-4 rounded-full hover:bg-zinc-800 transition-all group shadow-xl shadow-zinc-200"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.4 }}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <span>Speak to an Advisor</span>
                            <MoveRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.button>

                    </div>
                </div>
            </div>
        </section>
    );
}
