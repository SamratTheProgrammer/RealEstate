import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, BedDouble, Bath, Square, Calendar, AlertCircle, MessageCircle, PhoneCall } from "lucide-react";
import { PortfolioItem } from "../data/data";
import { LiveChatModal } from "./live-chat-modal";
import { CallModal } from "./call-modal";
import { useAuth } from "../context/AuthContext";

interface PropertyModalProps {
    property: PortfolioItem | null;
    onClose: () => void;
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
    const { logActivity } = useAuth();
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isAssigned, setIsAssigned] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isCallOpen, setIsCallOpen] = useState(false);
    const [callMode, setCallMode] = useState<'voice'|'video'>('voice');
    
    const assignedAgent = "Sarah Jenkins - Senior Agent";

    // Handle body scroll lock
    useEffect(() => {
        if (property || isChatOpen || isCallOpen || isConfirmModalOpen || isAssigned) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [property, isChatOpen, isCallOpen, isConfirmModalOpen, isAssigned]);

    if (!property && !isChatOpen && !isCallOpen && !isAssigned) return null;

    const handleInquire = () => {
        setIsConfirmModalOpen(true);
    };

    const handleConfirmInquiry = () => {
        setIsConfirmModalOpen(false);
        setIsAssigned(true);
        if (property) {
            logActivity('inquiry', `Inquired about ${property.title}`);
        }
    };

    return (
        <>
            <AnimatePresence>
                {property && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 overflow-y-auto overscroll-contain">
                <motion.div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                />
                
                <motion.div 
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden z-10 flex flex-col my-auto max-h-[90vh]"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                >
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2.5 bg-white/50 backdrop-blur hover:bg-white text-zinc-900 rounded-full transition-all z-20 shadow-sm"
                    >
                        <X size={20} strokeWidth={2.5} />
                    </button>

                    <div className="flex flex-col lg:flex-row h-full">
                        {/* Left: Images */}
                        <div className="w-full lg:w-3/5 flex flex-col lg:h-[80vh]">
                            <div className="h-64 sm:h-80 lg:h-2/3 w-full p-2 pb-1">
                                <img src={property.images?.[0] || property.image} alt={property.title} className="w-full h-full object-cover rounded-xl" />
                            </div>
                            <div className="flex gap-2 p-2 pt-1 h-32 lg:h-1/3">
                                <div className="w-1/2 h-full">
                                    <img src={property.images?.[1] || property.image} alt={property.title} className="w-full h-full object-cover rounded-xl" />
                                </div>
                                <div className="w-1/2 h-full">
                                    <img src={property.images?.[2] || property.image} alt={property.title} className="w-full h-full object-cover rounded-xl" />
                                </div>
                            </div>
                        </div>

                        {/* Right: Details */}
                        <div className="w-full lg:w-2/5 p-8 lg:p-10 flex flex-col overflow-y-auto overscroll-contain max-h-[80vh]">
                            <div className="inline-block bg-zinc-100 text-zinc-800 text-xs font-semibold px-3 py-1.5 rounded-full w-fit mb-4">
                                {property.type}
                            </div>
                            
                            <h2 className="text-3xl font-medium text-zinc-900 leading-tight">
                                {property.title}
                            </h2>
                            
                            <div className="flex items-center gap-2 text-zinc-500 mt-3">
                                <MapPin size={18} />
                                <span>{property.location}</span>
                            </div>

                            <div className="text-4xl font-semibold text-zinc-900 mt-6 pb-6 border-b border-zinc-100">
                                {property.price}
                            </div>

                            <div className="grid grid-cols-2 gap-y-6 gap-x-4 py-8 border-b border-zinc-100">
                                <div className="flex items-center gap-3 text-zinc-700">
                                    <div className="p-2 bg-zinc-50 rounded-lg"><BedDouble size={20} className="text-zinc-500" /></div>
                                    <div className="flex flex-col"><span className="text-sm font-medium">{property.beds}</span><span className="text-xs text-zinc-500">Beds</span></div>
                                </div>
                                <div className="flex items-center gap-3 text-zinc-700">
                                    <div className="p-2 bg-zinc-50 rounded-lg"><Bath size={20} className="text-zinc-500" /></div>
                                    <div className="flex flex-col"><span className="text-sm font-medium">{property.baths}</span><span className="text-xs text-zinc-500">Baths</span></div>
                                </div>
                                <div className="flex items-center gap-3 text-zinc-700">
                                    <div className="p-2 bg-zinc-50 rounded-lg"><Square size={20} className="text-zinc-500" /></div>
                                    <div className="flex flex-col"><span className="text-sm font-medium">{property.sqft}</span><span className="text-xs text-zinc-500">Sq Ft</span></div>
                                </div>
                                <div className="flex items-center gap-3 text-zinc-700">
                                    <div className="p-2 bg-zinc-50 rounded-lg"><Calendar size={20} className="text-zinc-500" /></div>
                                    <div className="flex flex-col"><span className="text-sm font-medium">{property.year}</span><span className="text-xs text-zinc-500">Built</span></div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-medium text-zinc-900 mb-3">About this property</h3>
                                <p className="text-sm text-zinc-500 leading-relaxed">
                                    {property.description}
                                </p>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-medium text-zinc-900 mb-3">Location</h3>
                                <div className="w-full h-48 rounded-xl overflow-hidden border border-zinc-200">
                                    <iframe 
                                        src={property.mapUrl} 
                                        width="100%" 
                                        height="100%" 
                                        style={{ border: 0 }} 
                                        allowFullScreen 
                                        loading="lazy" 
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            </div>

                            <div className="mt-10 pt-6 mt-auto">
                                <button 
                                    onClick={handleInquire}
                                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-medium py-4 rounded-xl transition-colors cursor-pointer shadow-lg shadow-zinc-200"
                                >
                                    Inquire Now
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
                )}
            </AnimatePresence>

            {/* Confirm Inquiry Modal */}
            <AnimatePresence>
                {isConfirmModalOpen && property && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <motion.div 
                            className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                        >
                            <div className="flex items-center gap-3 text-zinc-900 mb-4">
                                <AlertCircle className="text-zinc-500" size={24} />
                                <h3 className="text-xl font-semibold">Confirm Inquiry</h3>
                            </div>
                            
                            <p className="text-sm text-zinc-600 mb-6">
                                You are inquiring about <span className="font-semibold">{property.title}</span>. Your registered details will be sent directly to the assigned agent.
                            </p>

                            <div className="flex justify-end gap-3">
                                <button 
                                    onClick={() => setIsConfirmModalOpen(false)}
                                    className="px-5 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleConfirmInquiry}
                                    className="px-5 py-2.5 text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 rounded-lg transition-colors"
                                >
                                    Confirm & Chat
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Agent Assigned Modal */}
            <AnimatePresence>
                {isAssigned && property && !isChatOpen && !isCallOpen && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <motion.div 
                            className="bg-white rounded-2xl w-full max-w-lg p-8 shadow-2xl relative"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                        >
                            <button 
                                onClick={() => setIsAssigned(false)}
                                className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-900 rounded-full hover:bg-zinc-100 transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex flex-col items-center text-center gap-5 mt-2">
                                <div className="relative">
                                    <div className="w-24 h-24 rounded-full bg-zinc-900 flex items-center justify-center text-white text-4xl font-light overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" alt="Agent" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
                                </div>
                                
                                <div>
                                    <p className="text-xs text-zinc-400 font-bold tracking-widest uppercase mb-1">Your Representative</p>
                                    <p className="text-2xl font-semibold text-zinc-900">{assignedAgent}</p>
                                </div>

                                <p className="text-sm text-zinc-500 mt-2 mb-2">
                                    I'm reviewing your inquiry for {property.title}. How would you like to proceed?
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-2 border-t border-zinc-100 pt-6">
                                    <button 
                                        onClick={() => { setIsChatOpen(true); logActivity('chat', `Started chat with ${assignedAgent}`); }}
                                        className="flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all font-medium text-sm shadow-md hover:shadow-lg"
                                    >
                                        <MessageCircle size={18} />
                                        Live Chat
                                    </button>
                                    <button 
                                        onClick={() => { setCallMode('voice'); setIsCallOpen(true); logActivity('call', `Started voice call with ${assignedAgent}`); }}
                                        className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-zinc-200 text-zinc-900 rounded-full hover:bg-zinc-50 transition-colors font-medium text-sm shadow-sm"
                                    >
                                        <PhoneCall size={18} />
                                        Voice Call
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <LiveChatModal 
                isOpen={isChatOpen} 
                onClose={() => { setIsChatOpen(false); setIsAssigned(false); onClose(); }} 
                agentName={assignedAgent}
                onStartCall={(mode) => { setIsChatOpen(false); setCallMode(mode); setIsCallOpen(true); logActivity('call', `Started ${mode} call with ${assignedAgent}`); }}
            />
            
            <CallModal 
                isOpen={isCallOpen} 
                onClose={() => { setIsCallOpen(false); setIsAssigned(false); onClose(); }} 
                agentName={assignedAgent}
                mode={callMode}
            />
        </>
    );
}
