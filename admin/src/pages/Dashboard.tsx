import { TrendingUp, Users, Building, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export function Dashboard() {
    const stats = [
        { title: 'Total Revenue', value: '$24.5M', change: '+12.5%', trend: 'up', icon: DollarSign },
        { title: 'Active Properties', value: '142', change: '+18.2%', trend: 'up', icon: Building },
        { title: 'New Leads', value: '854', change: '-2.4%', trend: 'down', icon: Users },
        { title: 'Properties Sold', value: '38', change: '+4.1%', trend: 'up', icon: TrendingUp },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-zinc-900">Dashboard Overview</h1>
                    <p className="text-zinc-500 text-sm mt-1">Here's what's happening with your properties today.</p>
                </div>
                <button className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors w-fit">
                    Generate Report
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    const isUp = stat.trend === 'up';
                    return (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-600">
                                    <Icon size={20} />
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                    {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {stat.change}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-zinc-500 text-sm font-medium">{stat.title}</h3>
                                <p className="text-3xl font-semibold text-zinc-900 mt-1">{stat.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Mock Charts/Tables Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 min-h-[400px] flex items-center justify-center">
                    <p className="text-zinc-400">Revenue Chart Placeholder</p>
                </div>
                <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 min-h-[400px] flex items-center justify-center">
                    <p className="text-zinc-400">Recent Activity Placeholder</p>
                </div>
            </div>
        </div>
    );
}
