import { useState, useEffect } from 'react';
import { Check, X, ShieldAlert, ShieldCheck } from 'lucide-react';

export function Agents() {
    const [agents, setAgents] = useState<any[]>([]);

    useEffect(() => {
        const loadAgents = () => {
            const allAgents = JSON.parse(localStorage.getItem('estate_all_agents') || '[]');
            setAgents(allAgents);
        };
        loadAgents();
        const interval = setInterval(loadAgents, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleApprove = (id: string) => {
        const updated = agents.map(a => a.id === id ? { ...a, status: 'approved' } : a);
        setAgents(updated);
        localStorage.setItem('estate_all_agents', JSON.stringify(updated));
    };

    const handleReject = (id: string) => {
        const updated = agents.map(a => a.id === id ? { ...a, status: 'rejected' } : a);
        setAgents(updated);
        localStorage.setItem('estate_all_agents', JSON.stringify(updated));
    };

    const pendingAgents = agents.filter(a => a.status === 'pending');
    const activeAgents = agents.filter(a => a.status === 'approved');

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-light text-zinc-900 mb-2">Agent Management</h1>
                <p className="text-zinc-500">Review pending applications and manage active estate agents.</p>
            </div>

            {/* Pending Approvals */}
            <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-6">
                <div className="flex items-center gap-3 mb-6">
                    <ShieldAlert className="w-5 h-5 text-amber-500" />
                    <h2 className="text-lg font-medium text-zinc-900">Pending Applications</h2>
                    <span className="bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full text-xs font-bold">{pendingAgents.length}</span>
                </div>
                
                {pendingAgents.length === 0 ? (
                    <p className="text-zinc-500 text-sm">No pending applications at this time.</p>
                ) : (
                    <div className="space-y-4">
                        {pendingAgents.map(agent => (
                            <div key={agent.id} className="flex flex-col md:flex-row justify-between md:items-center p-4 bg-zinc-50 rounded-2xl border border-zinc-200 gap-4">
                                <div>
                                    <h3 className="font-medium text-zinc-900">{agent.name}</h3>
                                    <p className="text-sm text-zinc-500">{agent.email} &bull; {agent.phone}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => handleReject(agent.id)}
                                        className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors flex items-center gap-2"
                                    >
                                        <X size={16} /> Reject
                                    </button>
                                    <button 
                                        onClick={() => handleApprove(agent.id)}
                                        className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors flex items-center gap-2"
                                    >
                                        <Check size={16} /> Approve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Active Agents */}
            <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-6">
                <div className="flex items-center gap-3 mb-6">
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                    <h2 className="text-lg font-medium text-zinc-900">Active Agents</h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-zinc-200 text-sm text-zinc-500">
                                <th className="py-3 font-medium">Agent Details</th>
                                <th className="py-3 font-medium">Contact</th>
                                <th className="py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activeAgents.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="py-4 text-sm text-zinc-500 text-center">No active agents.</td>
                                </tr>
                            ) : (
                                activeAgents.map((agent) => (
                                    <tr key={agent.id} className="border-b border-zinc-100 last:border-0">
                                        <td className="py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-medium text-zinc-600">
                                                    {agent.name.charAt(0)}
                                                </div>
                                                <span className="font-medium text-zinc-900">{agent.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-sm text-zinc-500">
                                            {agent.email}
                                        </td>
                                        <td className="py-4">
                                            <span className="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full uppercase tracking-widest">
                                                Approved
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
