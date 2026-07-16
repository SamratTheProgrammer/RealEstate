import { useState } from 'react';
import { Search, Edit2, Trash2, Shield, User as UserIcon } from 'lucide-react';

export function Users() {
    const [users, setUsers] = useState([
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active', lastActive: '2 mins ago' },
        { id: 2, name: 'Robert Smith', email: 'robert@example.com', role: 'Agent', status: 'Active', lastActive: '1 hr ago' },
        { id: 3, name: 'Emily Davis', email: 'emily@example.com', role: 'Agent', status: 'Offline', lastActive: '2 days ago' },
        { id: 4, name: 'Michael Brown', email: 'michael@example.com', role: 'Client', status: 'Pending', lastActive: 'Never' },
        { id: 5, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Client', status: 'Active', lastActive: '5 mins ago' },
    ]);

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    return (
        <div className="space-y-6 flex flex-col h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-zinc-900">Users</h1>
                    <p className="text-zinc-500 text-sm mt-1">Manage team members and client accounts</p>
                </div>
                <button className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors w-fit flex items-center gap-2">
                    <UserIcon size={18} />
                    Invite User
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm flex-1 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-zinc-200 flex items-center justify-between">
                    <div className="relative w-full max-w-md">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                        <input 
                            type="text" 
                            placeholder="Search users by name or email..." 
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none"
                        />
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                        <select className="bg-zinc-50 border border-zinc-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 appearance-none min-w-[120px]">
                            <option value="">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="agent">Agent</option>
                            <option value="client">Client</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-zinc-50/50 text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-6 py-4 font-medium">User</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Last Active</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-zinc-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-600 font-medium">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-zinc-900">{user.name}</p>
                                                <p className="text-xs text-zinc-500 mt-0.5">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 text-zinc-700">
                                            {user.role === 'Admin' && <Shield size={14} className="text-zinc-500" />}
                                            {user.role}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${
                                                user.status === 'Active' ? 'bg-emerald-500' : 
                                                user.status === 'Pending' ? 'bg-amber-500' : 
                                                'bg-zinc-300'
                                            }`}></div>
                                            <span className="text-zinc-600">{user.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-500">{user.lastActive}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(user.id)} className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
