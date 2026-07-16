import { useAuth } from '../context/AuthContext';
import { Users, Home, TrendingUp, MessageCircle } from 'lucide-react';

export function Dashboard() {
    const { agent } = useAuth();

    const stats = [
        { label: 'Total Customers', value: '24', icon: Users, trend: '+12%' },
        { label: 'Active Properties', value: '12', icon: Home, trend: '+3%' },
        { label: 'Profile Views', value: '1,429', icon: TrendingUp, trend: '+28%' },
        { label: 'Unread Messages', value: '5', icon: MessageCircle, trend: 'New' },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-light text-zinc-900 mb-2">Welcome back, {agent?.name}</h1>
            <p className="text-zinc-500 mb-8">Here is what's happening with your properties and clients today.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <div key={idx} className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-zinc-50 rounded-2xl text-zinc-900">
                                    <Icon size={20} />
                                </div>
                                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                    {stat.trend}
                                </span>
                            </div>
                            <span className="text-3xl font-medium text-zinc-900 mb-1">{stat.value}</span>
                            <span className="text-sm font-medium text-zinc-500">{stat.label}</span>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl border border-zinc-200 shadow-sm p-6">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6">Recent Activity</h2>
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-4 items-start pb-6 border-b border-zinc-100 last:border-0 last:pb-0">
                                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
                                    <MessageCircle size={16} className="text-zinc-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-zinc-900">
                                        <span className="font-medium">Sarah Jenkins</span> sent you a message regarding <span className="font-medium">The Beverly Hills Mansion</span>.
                                    </p>
                                    <p className="text-xs text-zinc-400 mt-1">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-6">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6">Quick Actions</h2>
                    <div className="space-y-3">
                        <button className="w-full text-left px-4 py-3 bg-zinc-50 hover:bg-zinc-100 transition-colors rounded-xl text-sm font-medium text-zinc-900">
                            Add New Property
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-50 hover:bg-zinc-100 transition-colors rounded-xl text-sm font-medium text-zinc-900">
                            Review Customer Inquiries
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-50 hover:bg-zinc-100 transition-colors rounded-xl text-sm font-medium text-zinc-900">
                            Update Profile Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
