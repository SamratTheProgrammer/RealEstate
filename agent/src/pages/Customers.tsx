import { useState } from 'react';
import { Search, MessageCircle, Phone, Video, Ban, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { CallModal } from '../components/CallModal';

export function Customers() {
    const [customers, setCustomers] = useState([
        { id: 1, name: 'Eleanor Shellstrop', property: 'The Beverly Hills Mansion', status: 'online', isBlocked: false },
        { id: 2, name: 'Chidi Anagonye', property: 'Penthouse Suite, NY', status: 'offline', isBlocked: false },
        { id: 3, name: 'Tahani Al-Jamil', property: 'Modern Smart Home', status: 'online', isBlocked: false },
        { id: 4, name: 'Jason Mendoza', property: 'Oceanfront Villa', status: 'offline', isBlocked: true },
    ]);
    const [activeChat, setActiveChat] = useState<number | null>(1);
    const [isCallOpen, setIsCallOpen] = useState(false);
    const [callMode, setCallMode] = useState<'voice'|'video'>('voice');
    const [blockConfirmId, setBlockConfirmId] = useState<number | null>(null);

    const handleBlockAction = (customer: any) => {
        if (customer.isBlocked) {
            // Unblock immediately
            toggleBlock(customer.id, false);
        } else {
            // Confirm block
            setBlockConfirmId(customer.id);
        }
    };

    const toggleBlock = (id: number, block: boolean) => {
        setCustomers(customers.map(c => c.id === id ? { ...c, isBlocked: block } : c));
        toast.success(block ? 'Customer blocked' : 'Customer unblocked');
        setBlockConfirmId(null);
    };

    return (
        <div className="flex h-[calc(100vh-7.5rem)] min-h-[600px] bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
            {/* Customer List */}
            <div className="w-80 border-r border-zinc-200 flex flex-col">
                <div className="p-4 border-b border-zinc-200">
                    <h2 className="text-xl font-medium text-zinc-900 mb-4">Customers</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search customers..." 
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-zinc-400 transition-colors"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {customers.map(customer => (
                        <button 
                            key={customer.id}
                            onClick={() => setActiveChat(customer.id)}
                            className={`w-full text-left p-3 rounded-xl transition-colors flex items-center gap-3 ${activeChat === customer.id ? 'bg-zinc-100' : 'hover:bg-zinc-50'}`}
                        >
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600 font-medium shrink-0">
                                    {customer.name.charAt(0)}
                                </div>
                                {customer.status === 'online' && !customer.isBlocked && (
                                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5">
                                    <span className={`font-medium text-sm truncate ${customer.isBlocked ? 'text-zinc-400 line-through' : 'text-zinc-900'}`}>{customer.name}</span>
                                </div>
                                <span className="text-xs text-zinc-500 truncate block">{customer.property}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {activeChat ? (
                <div className="flex-1 flex flex-col">
                    {(() => {
                        const customer = customers.find(c => c.id === activeChat);
                        if (!customer) return null;
                        
                        return (
                            <>
                                {/* Chat Header */}
                                <div className="p-4 border-b border-zinc-200 flex justify-between items-center bg-white">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600 font-medium">
                                            {customer.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-sm text-zinc-900">{customer.name}</h3>
                                            <p className="text-xs text-zinc-500">Inquiring about: {customer.property}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {!customer.isBlocked && (
                                            <>
                                                <button 
                                                    onClick={() => { setCallMode('voice'); setIsCallOpen(true); }}
                                                    className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
                                                >
                                                    <Phone size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => { setCallMode('video'); setIsCallOpen(true); }}
                                                    className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
                                                >
                                                    <Video size={18} />
                                                </button>
                                            </>
                                        )}
                                        <div className="w-px h-6 bg-zinc-200 mx-1"></div>
                                        <button 
                                            onClick={() => handleBlockAction(customer)}
                                            className={`p-2 rounded-full transition-colors ${customer.isBlocked ? 'text-red-500 bg-red-50 hover:bg-red-100' : 'text-zinc-400 hover:text-red-500 hover:bg-red-50'}`}
                                            title={customer.isBlocked ? "Unblock Customer" : "Block Customer"}
                                        >
                                            <Ban size={18} />
                                        </button>
                                    </div>
                                </div>

                                {/* Chat Messages */}
                                <div className="flex-1 p-6 overflow-y-auto bg-zinc-50 flex flex-col gap-4">
                                    {customer.isBlocked ? (
                                        <div className="m-auto text-center">
                                            <Ban className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
                                            <h3 className="text-zinc-900 font-medium mb-1">Customer Blocked</h3>
                                            <p className="text-zinc-500 text-sm">You will not receive messages or calls from this customer.</p>
                                        </div>
                                    ) : (
                                        <div className="text-center text-xs text-zinc-400 uppercase tracking-widest my-4">Today</div>
                                    )}
                                </div>

                                {/* Chat Input */}
                                <div className="p-4 bg-white border-t border-zinc-200">
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="text" 
                                            disabled={customer.isBlocked}
                                            placeholder={customer.isBlocked ? "Cannot send messages to a blocked customer" : "Type a message..."}
                                            className="flex-1 bg-zinc-50 border border-zinc-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-zinc-400 disabled:opacity-50 disabled:cursor-not-allowed"
                                        />
                                        <button disabled={customer.isBlocked} className="w-10 h-10 flex items-center justify-center bg-zinc-900 text-white rounded-full disabled:opacity-50 hover:bg-zinc-800 transition-all active:scale-95 shadow-md">
                                            <Send size={16} className="-ml-0.5 mt-0.5" />
                                        </button>
                                    </div>
                                </div>
                            </>
                        );
                    })()}
                </div>
            ) : (
                <div className="flex-1 flex items-center justify-center bg-zinc-50 text-zinc-400">
                    Select a customer to view conversation
                </div>
            )}
            
            {/* Call Modal */}
            <CallModal 
                isOpen={isCallOpen} 
                onClose={() => setIsCallOpen(false)} 
                agentName={customers.find(c => c.id === activeChat)?.name || "Customer"} 
                mode={callMode} 
            />

            {/* Block Confirmation Modal */}
            {blockConfirmId !== null && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-xl">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <Ban className="text-red-600 w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-medium text-center text-zinc-900 mb-2">Block Customer?</h3>
                        <p className="text-zinc-500 text-center text-sm mb-6">
                            Are you sure you want to block {customers.find(c => c.id === blockConfirmId)?.name}? You will no longer receive messages or calls from them.
                        </p>
                        <div className="flex gap-3">
                            <button 
                                onClick={() => setBlockConfirmId(null)}
                                className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-200 text-zinc-700 font-medium hover:bg-zinc-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => toggleBlock(blockConfirmId, true)}
                                className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
                            >
                                Yes, Block
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
