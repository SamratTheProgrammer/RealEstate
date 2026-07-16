import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { X, Send, Phone, Video, Maximize2, Minimize2, PanelLeft, PanelRight, GripHorizontal } from "lucide-react";

interface LiveChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    agentName: string;
    onStartCall: (mode: 'voice' | 'video') => void;
}

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'agent';
    timestamp: Date;
}

export function LiveChatModal({ isOpen, onClose, agentName, onStartCall }: LiveChatModalProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const dragControls = useDragControls();

    const [isMobile, setIsMobile] = useState(false);
    const [windowMode, setWindowMode] = useState<'floating' | 'fullscreen' | 'dock-left' | 'dock-right'>('floating');

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            if (mobile && isOpen) {
                setWindowMode('fullscreen');
            }
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setTimeout(() => {
                setMessages([{
                    id: '1',
                    text: `Hello, I'm ${agentName}. How can I assist you with your luxury property search today?`,
                    sender: 'agent',
                    timestamp: new Date()
                }]);
            }, 500);
        }
    }, [isOpen, agentName, messages.length]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newUserMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputText("");
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: "I've received your request. Would you prefer to schedule a private viewing or discuss the details over a quick video call?",
                sender: 'agent',
                timestamp: new Date()
            }]);
        }, 1500);
    };

    if (!isOpen) return null;

    const windowVariants: any = {
        floating: {
            width: isMobile ? "100vw" : 400,
            height: isMobile ? "100vh" : 600,
            borderRadius: isMobile ? 0 : 24,
            left: "50%",
            top: "50%",
            x: "-50%",
            y: "-50%",
            opacity: 1,
            scale: 1,
            transition: { type: "spring", damping: 25, stiffness: 300 }
        },
        fullscreen: {
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
            left: 0,
            top: 0,
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring", damping: 25, stiffness: 300 }
        },
        'dock-left': {
            width: isMobile ? "100vw" : 400,
            height: "100vh",
            borderRadius: 0,
            left: 0,
            top: 0,
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring", damping: 25, stiffness: 300 }
        },
        'dock-right': {
            width: isMobile ? "100vw" : 400,
            height: "100vh",
            borderRadius: 0,
            left: "100%",
            top: 0,
            x: "-100%",
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring", damping: 25, stiffness: 300 }
        }
    };

    return (
        <AnimatePresence>
            <motion.div 
                className={`fixed z-[120] bg-white shadow-2xl border border-zinc-200 overflow-hidden flex flex-col ${windowMode !== 'floating' ? 'rounded-none' : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={windowMode}
                variants={windowVariants}
                exit={{ opacity: 0, scale: 0.95 }}
                drag={windowMode === 'floating' && !isMobile}
                dragListener={false}
                dragControls={dragControls}
                dragMomentum={false}
            >
                {/* Header */}
                <div 
                    className="bg-zinc-900 text-white p-4 flex flex-col border-b border-zinc-800 select-none"
                    onPointerDown={(e) => windowMode === 'floating' && dragControls.start(e)}
                    style={{ cursor: windowMode === 'floating' && !isMobile ? 'grab' : 'default' }}
                >
                    {/* Top window controls row */}
                    {!isMobile && (
                        <div className="flex items-center justify-between w-full mb-3 pb-3 border-b border-zinc-800/50">
                            <div className="flex items-center gap-1.5 opacity-50 cursor-grab active:cursor-grabbing hover:opacity-100 transition-opacity">
                                <GripHorizontal size={14} />
                                <span className="text-[10px] uppercase tracking-widest font-bold">Drag</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <button 
                                    onClick={() => setWindowMode('floating')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'floating' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    title="Small / Floating"
                                >
                                    <Minimize2 size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('fullscreen')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'fullscreen' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    title="Full Screen"
                                >
                                    <Maximize2 size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('dock-left')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'dock-left' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    title="Dock Left"
                                >
                                    <PanelLeft size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('dock-right')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'dock-right' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    title="Dock Right"
                                >
                                    <PanelRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {/* Agent Details Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800">
                                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop" alt="Agent" className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-900 rounded-full"></div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="font-medium text-sm tracking-wide">{agentName}</h3>
                                <p className="text-[10px] text-zinc-400 mt-0.5 uppercase tracking-widest font-medium">Online</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-1.5">
                            <button onClick={() => onStartCall('video')} className="hover:bg-zinc-800 p-2 rounded-full transition-colors text-zinc-300 hover:text-white">
                                <Video size={16} />
                            </button>
                            <button onClick={() => onStartCall('voice')} className="hover:bg-zinc-800 p-2 rounded-full transition-colors text-zinc-300 hover:text-white">
                                <Phone size={16} />
                            </button>
                            <div className="w-px h-4 bg-zinc-700 mx-1"></div>
                            <button onClick={onClose} className="hover:bg-red-500/20 hover:text-red-400 p-2 rounded-full transition-colors text-zinc-400">
                                <X size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-5 bg-zinc-50 flex flex-col gap-6">
                    <div className="flex justify-center mb-2">
                        <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest bg-zinc-100 px-3 py-1 rounded-full">
                            Today
                        </span>
                    </div>

                    {messages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-[13px] shadow-sm relative ${msg.sender === 'user' ? 'bg-zinc-900 text-white rounded-tr-sm' : 'bg-white border border-zinc-200 text-zinc-800 rounded-tl-sm'}`}>
                                {msg.text}
                                <div className={`text-[9px] mt-1.5 ${msg.sender === 'user' ? 'text-zinc-400' : 'text-zinc-400'} text-right font-medium`}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-zinc-200 px-4 py-3.5 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                                <motion.div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                                <motion.div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                                <motion.div className="w-1.5 h-1.5 bg-zinc-300 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} className="h-2" />
                </div>

                {/* Input Area */}
                <div className="bg-white p-3 border-t border-zinc-100">
                    <form onSubmit={handleSend} className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full p-1.5">
                        <input 
                            type="text" 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Message..." 
                            className="flex-1 bg-transparent px-4 py-1.5 text-[13px] focus:outline-none text-zinc-800 placeholder-zinc-400"
                        />
                        <button type="submit" disabled={!inputText.trim()} className="w-8 h-8 bg-zinc-900 text-white rounded-full flex items-center justify-center shadow-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-800 transition-colors">
                            <Send size={14} className="ml-0.5" />
                        </button>
                    </form>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
