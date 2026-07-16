import { useState } from "react";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioData, PortfolioItem } from "../data/data";
import { PropertyModal } from "../components/property-modal";

export function Portfolio() {
    const [selectedProperty, setSelectedProperty] = useState<PortfolioItem | null>(null);

    return (
        <section id="portfolio" className="py-20 md:py-32 px-4 md:px-16 lg:px-24 xl:px-32 w-full bg-gray-50">
            <div className="max-w-7xl mx-auto flex flex-col">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
                    <div className="flex flex-col items-start">
                        <motion.div className="flex items-center gap-1.5"
                            initial={{ y: -20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                        >
                            <span className="size-1.5 bg-zinc-900"></span>
                            <span className="text-sm text-zinc-900">
                                FEATURED PORTFOLIO
                            </span>
                        </motion.div>

                        <motion.h2 className="text-3xl md:text-5xl text-zinc-900 mt-5 leading-tight font-medium max-w-lg"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                        >
                            Exclusive Properties in Prime Locations
                        </motion.h2>
                    </div>

                    <Link to="/properties" className="flex items-center gap-2 text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors group">
                        <motion.div className="flex items-center gap-2"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                        >
                            <span>View All Listings</span>
                            <MoveRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                        </motion.div>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                    {portfolioData.map((item, index) => (
                        <motion.div key={item.id} 
                            onClick={() => setSelectedProperty(item)}
                            className="group flex flex-col gap-4 cursor-pointer"
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                        >
                            <div className="relative overflow-hidden rounded-xl h-80 md:h-100 w-full bg-zinc-200">
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-zinc-900 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-medium text-zinc-900 group-hover:text-zinc-700 transition-colors">
                                        {item.title}
                                    </h3>
                                    <span className="text-lg font-medium text-zinc-900">
                                        {item.price}
                                    </span>
                                </div>
                                <p className="text-sm text-zinc-500">
                                    {item.location}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center mt-16">
                    <Link to="/properties">
                        <motion.button className="px-8 py-4 bg-zinc-900 text-white rounded-full font-medium transition-all hover:bg-zinc-800 flex items-center justify-center gap-2 shadow-lg group"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                        >
                            View More Properties
                            <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </Link>
                </div>

            </div>
            
            {/* Property Details Modal */}
            <PropertyModal 
                property={selectedProperty} 
                onClose={() => setSelectedProperty(null)} 
            />
        </section>
    );
}
