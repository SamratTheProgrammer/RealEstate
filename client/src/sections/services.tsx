import { motion } from "framer-motion";
import { Building, TrendingUp, Scale, Briefcase } from "lucide-react";
import { servicesData } from "../data/data";

const iconMap: Record<string, React.ElementType> = {
    Building,
    TrendingUp,
    Scale,
    Briefcase
};

export function Services() {
    return (
        <section id="services" className="py-20 md:py-32 px-4 md:px-16 lg:px-24 xl:px-32 w-full bg-white">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.div className="flex items-center gap-1.5"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <span className="size-1.5 bg-zinc-900"></span>
                    <span className="text-sm text-zinc-900">
                        OUR SERVICES
                    </span>
                </motion.div>

                <motion.h2 className="text-3xl md:text-5xl text-zinc-900 mt-5 leading-tight font-medium text-center max-w-2xl"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    Comprehensive Solutions for Your Real Estate Needs
                </motion.h2>

                <motion.p className="text-zinc-500 text-sm md:text-base mt-4 text-center max-w-xl mb-16"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    From property management to investment strategy, we provide the expertise to guide you through every step of your journey.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                    {servicesData.map((service, index) => {
                        const Icon = iconMap[service.iconName];
                        return (
                            <motion.div key={service.id} 
                                className="bg-gray-50 border border-gray-100 p-8 rounded-xl flex flex-col items-start gap-5 hover:bg-zinc-900 hover:text-white transition-colors duration-300 group cursor-pointer"
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                            >
                                <div className="p-3 bg-white rounded-lg text-zinc-900 group-hover:bg-zinc-800 group-hover:text-white transition-colors duration-300">
                                    {Icon && <Icon size={24} strokeWidth={1.5} />}
                                </div>
                                <h3 className="text-xl font-medium text-zinc-900 group-hover:text-white transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors duration-300 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
