import { useState, useEffect } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, Maximize2, Minimize2, PanelLeft, PanelRight, GripHorizontal } from "lucide-react";

interface CallModalProps {
    isOpen: boolean;
    onClose: () => void;
    agentName: string;
    mode: 'voice' | 'video';
}

export function CallModal({ isOpen, onClose, agentName, mode }: CallModalProps) {
    const [status, setStatus] = useState<'calling' | 'connected'>('calling');
    const [duration, setDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    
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
        if (!isOpen) {
            setStatus('calling');
            setDuration(0);
            setIsMuted(false);
            setIsVideoOff(false);
            return;
        }

        // Simulate connection after 3 seconds
        const connectTimer = setTimeout(() => {
            setStatus('connected');
        }, 3000);

        return () => clearTimeout(connectTimer);
    }, [isOpen]);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (status === 'connected') {
            interval = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const formatDuration = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (!isOpen) return null;

    const windowVariants: any = {
        floating: {
            width: isMobile ? "100vw" : 400,
            height: isMobile ? "100vh" : 650,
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
                className={`fixed z-[120] bg-zinc-900 shadow-2xl border border-zinc-800 overflow-hidden flex flex-col ${windowMode !== 'floating' ? 'rounded-none' : ''}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={windowMode}
                variants={windowVariants}
                exit={{ opacity: 0, scale: 0.95 }}
                drag={windowMode === 'floating' && !isMobile}
                dragListener={false}
                dragControls={dragControls}
                dragMomentum={false}
            >
                {/* Header Controls */}
                <div 
                    className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent p-4 flex flex-col select-none"
                    onPointerDown={(e) => windowMode === 'floating' && dragControls.start(e)}
                    style={{ cursor: windowMode === 'floating' && !isMobile ? 'grab' : 'default' }}
                >
                    {!isMobile && (
                        <div className="flex items-center justify-between w-full">
                            <div className="flex items-center gap-1.5 opacity-60 cursor-grab active:cursor-grabbing hover:opacity-100 transition-opacity text-white">
                                <GripHorizontal size={14} />
                                <span className="text-[10px] uppercase tracking-widest font-bold">Drag</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <button 
                                    onClick={() => setWindowMode('floating')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'floating' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                                    title="Small / Floating"
                                >
                                    <Minimize2 size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('fullscreen')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'fullscreen' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                                    title="Full Screen"
                                >
                                    <Maximize2 size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('dock-left')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'dock-left' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                                    title="Dock Left"
                                >
                                    <PanelLeft size={14} />
                                </button>
                                <button 
                                    onClick={() => setWindowMode('dock-right')}
                                    className={`p-1.5 rounded transition-colors ${windowMode === 'dock-right' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                                    title="Dock Right"
                                >
                                    <PanelRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex-1 relative flex flex-col items-center justify-between w-full h-full pb-8">
                    {mode === 'video' ? (
                        <>
                            {/* Video Background (Agent) */}
                            <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
                                {status === 'connected' ? (
                                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" alt="Agent Video" className="w-full h-full object-cover opacity-80" />
                                ) : (
                                    <div className="text-zinc-600 animate-pulse text-xl">Connecting Video...</div>
                                )}
                            </div>

                            {/* PIP Video (User) */}
                            {status === 'connected' && !isVideoOff && (
                                <div className="absolute bottom-32 right-6 w-24 h-36 sm:w-28 sm:h-40 bg-zinc-700 rounded-xl overflow-hidden shadow-xl border-2 border-zinc-600/50 flex items-center justify-center z-20">
                                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" alt="Your Video" className="w-full h-full object-cover" />
                                </div>
                            )}

                            {/* Video Call Overlay Info */}
                            <div className="relative z-10 w-full pt-16 px-6 flex justify-between items-start mt-4 pointer-events-none">
                                <div>
                                    <h2 className="text-2xl font-medium text-white mb-1 drop-shadow-md">{agentName}</h2>
                                    <p className="text-zinc-200 drop-shadow-md">
                                        {status === 'calling' ? 'Calling...' : formatDuration(duration)}
                                    </p>
                                </div>
                            </div>
                        </>
                    ) : (
                        // Voice Call UI
                        <div className="flex flex-col items-center gap-4 mt-24">
                            <div className="relative">
                                <motion.div 
                                    className="absolute inset-0 bg-blue-500 rounded-full opacity-20"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                                
                                <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center text-4xl font-light border-4 border-zinc-700 relative z-10 overflow-hidden">
                                   <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" alt="Agent" className="w-full h-full object-cover" />
                                </div>
                            </div>

                            <div className="text-center mt-6 text-white">
                                <h2 className="text-2xl font-medium mb-1">{agentName}</h2>
                                <p className="text-zinc-400">
                                    {status === 'calling' ? 'Calling...' : formatDuration(duration)}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Common Controls */}
                    <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-6 mt-auto bg-zinc-900/80 backdrop-blur-md px-6 py-4 rounded-full border border-zinc-700">
                        <button 
                            onClick={() => setIsMuted(!isMuted)}
                            className={`p-3.5 sm:p-4 rounded-full transition-colors ${isMuted ? 'bg-zinc-100 text-zinc-900' : 'bg-zinc-800/80 text-white hover:bg-zinc-700'}`}
                        >
                            {isMuted ? <MicOff size={22} /> : <Mic size={22} />}
                        </button>
                        
                        {mode === 'video' && (
                            <button 
                                onClick={() => setIsVideoOff(!isVideoOff)}
                                className={`p-3.5 sm:p-4 rounded-full transition-colors ${isVideoOff ? 'bg-zinc-100 text-zinc-900' : 'bg-zinc-800/80 text-white hover:bg-zinc-700'}`}
                            >
                                {isVideoOff ? <VideoOff size={22} /> : <Video size={22} />}
                            </button>
                        )}

                        <button 
                            onClick={onClose}
                            className="p-4 sm:p-5 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                        >
                            <PhoneOff size={24} />
                        </button>

                        <button className="p-3.5 sm:p-4 rounded-full bg-zinc-800/80 text-white hover:bg-zinc-700 transition-colors">
                            <Volume2 size={22} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
