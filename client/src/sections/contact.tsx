import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import houseImage from "../assets/house.png";
import { LiveChatModal } from "../components/live-chat-modal";
import { CallModal } from "../components/call-modal";
import { useAuth } from "../context/AuthContext";

export function Contact() {
    const { logActivity } = useAuth();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isCallOpen, setIsCallOpen] = useState(false);
    const [callMode, setCallMode] = useState<'voice'|'video'>('voice');
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    
    const assignedAgent = "Sarah Jenkins - Senior Agent";

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        logActivity('inquiry', `Submitted general contact inquiry`);
    };

    return (
        <section className="py-20 w-full flex items-center justify-center">
            <div className="max-w-5xl w-full mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* Left Column: Contact Form */}
                <div className="flex flex-col">

                    <motion.div className="flex items-center gap-1.5"
                        initial={{ y: -20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <span className="size-1.5 bg-zinc-900"></span>
                        <span className="text-sm text-zinc-900">
                            CONTACT
                        </span>
                    </motion.div>

                    <motion.h2 className="text-3xl md:text-[40px]/11 text-zinc-900 mt-5 leading-tight font-medium max-w-100"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        Connect with us <br />to get the best deal
                    </motion.h2>

                    {/* Form or Assigned Agent UI */}
                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.form 
                                key="form"
                                className="mt-15 flex flex-col gap-6" 
                                onSubmit={handleFormSubmit}
                                initial={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <motion.label className="text-sm text-zinc-600 mb-2">YOUR NAME</motion.label>
                                        <motion.input type="text" required placeholder="Michael Anderson" 
                                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                                            className="w-full border border-zinc-200 rounded-sm px-4 py-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 transition-colors" 
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <motion.label className="text-sm text-zinc-600 mb-2">EMAIL ADDRESS</motion.label>
                                        <motion.input type="email" required placeholder="michael@estate.com" 
                                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                                            className="w-full border border-zinc-200 rounded-sm px-4 py-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 transition-colors" 
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <motion.label className="text-sm text-zinc-600 mb-2">PHONE NUMBER</motion.label>
                                        <motion.input type="tel" placeholder="E.g. +123 456 789 00" 
                                            value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                                            className="w-full border border-zinc-200 rounded-sm px-4 py-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 transition-colors" 
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <motion.label className="text-sm text-zinc-600 mb-2">SUBJECT</motion.label>
                                        <motion.input type="text" placeholder="E.g. Buying Property" 
                                            value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}
                                            className="w-full border border-zinc-200 rounded-sm px-4 py-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 transition-colors" 
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <motion.label className="text-sm text-zinc-600 mb-2">MESSAGE</motion.label>
                                    <motion.textarea rows={4} required placeholder="E.g. I want to buy a property" 
                                        value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                                        className="w-full border border-zinc-200 rounded-sm px-4 py-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 transition-colors resize-none" 
                                    />
                                </div>

                                <motion.div className="mt-2">
                                    <button type="submit" className="bg-black hover:bg-zinc-900 text-white text-xs px-6 py-3.5 rounded-full transition-colors duration-200 cursor-pointer">
                                        GET STARTED
                                    </button>
                                </motion.div>
                            </motion.form>
                        ) : (
                            <motion.div 
                                key="assigned"
                                className="mt-10 bg-zinc-50 border border-zinc-200 rounded-2xl p-8"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <div className="flex items-center gap-3 text-green-600 mb-6">
                                    <CheckCircle2 size={24} />
                                    <h3 className="text-lg font-medium text-zinc-900">Request Received</h3>
                                </div>
                                <p className="text-zinc-600 mb-8">
                                    We've matched you with an expert to help you find your dream property. You can connect with them right now.
                                </p>

                                <div className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm flex flex-col items-center text-center gap-5">
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center text-white text-3xl font-light">
                                            {assignedAgent.charAt(0)}
                                        </div>
                                        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                    </div>
                                    
                                    <div>
                                        <p className="text-xs text-zinc-400 font-medium tracking-wider uppercase mb-1">Your Representative</p>
                                        <p className="text-xl font-semibold text-zinc-900">{assignedAgent}</p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4 border-t border-zinc-50 pt-6">
                                        <button 
                                        onClick={() => { setIsChatOpen(true); logActivity('chat', `Started chat with ${assignedAgent}`); }}
                                        className="flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all font-medium text-sm shadow-md hover:shadow-lg"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                                        Live Chat
                                    </button>
                                    <button 
                                        onClick={() => { setCallMode('voice'); setIsCallOpen(true); logActivity('call', `Started voice call with ${assignedAgent}`); }}
                                        className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-zinc-200 text-zinc-900 rounded-full hover:bg-zinc-50 transition-colors font-medium text-sm shadow-sm"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                        Voice Call
                                    </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Column: Key Details Image Card */}
                <motion.div className="relative overflow-hidden group flex justify-center" 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <div className="relative w-95.5 h-113.75 overflow-hidden rounded-xl">
                        <img src={houseImage} alt="Contact House" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 select-none brightness-80" />

                        {/* Details Content Overlay */}
                        <div className="absolute bottom-10 left-10 flex flex-col gap-2.5 z-10">
                            <span className="text-base text-white">
                                KEY DETAILS
                            </span>
                            <motion.div className="flex flex-col gap-1 text-sm text-white"
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                            >
                                <p>Monday-Friday: 10 AM - 6 PM</p>
                                <p>Saturday: 10 AM - 4 PM</p>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

            </div>

            <LiveChatModal 
                isOpen={isChatOpen} 
                onClose={() => setIsChatOpen(false)} 
                agentName={assignedAgent}
                onStartCall={(mode) => { setIsChatOpen(false); setCallMode(mode); setIsCallOpen(true); logActivity('call', `Started ${mode} call with ${assignedAgent}`); }}
            />
            
            <CallModal 
                isOpen={isCallOpen} 
                onClose={() => setIsCallOpen(false)} 
                agentName={assignedAgent}
                mode={callMode}
            />
        </section>
    );
}
