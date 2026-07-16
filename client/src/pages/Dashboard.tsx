import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Clock, MessageCircle, PhoneCall, Building2, ChevronRight, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export function Dashboard() {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
                <p>Please log in to view your dashboard.</p>
            </div>
        );
    }

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'chat': return <MessageCircle size={16} className="text-blue-500" />;
            case 'call': return <PhoneCall size={16} className="text-green-500" />;
            case 'inquiry': return <Building2 size={16} className="text-purple-500" />;
            default: return <Activity size={16} className="text-zinc-500" />;
        }
    };

    return (
        <div className="pt-32 pb-20 min-h-screen bg-zinc-50/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold text-zinc-900">Welcome back, {user.name.split(' ')[0]}</h1>
                    <p className="text-zinc-500 mt-1">Here is a summary of your recent real estate activity.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Quick Stats & Profile */}
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-zinc-900 text-white flex items-center justify-center text-2xl font-light">
                                    {user.photoUrl ? (
                                        <img src={user.photoUrl} alt="Profile" className="w-full h-full rounded-full object-cover" />
                                    ) : (
                                        user.name.charAt(0)
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg text-zinc-900">{user.name}</h3>
                                    <p className="text-sm text-zinc-500">{user.email}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-3 pt-4 border-t border-zinc-100">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-500">Phone</span>
                                    <span className="font-medium text-zinc-900">{user.phone || 'Not set'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-500">Status</span>
                                    <span className="font-medium text-zinc-900">{user.employmentStatus || 'Not set'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-500">Pre-approved</span>
                                    <span className="font-medium text-green-600">{user.mortgageAmount || 'Not set'}</span>
                                </div>
                            </div>

                            <Link to="/profile" className="mt-6 w-full flex items-center justify-center py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-lg text-sm font-medium transition-colors">
                                Edit Profile
                            </Link>
                        </div>

                        <div className="bg-zinc-900 text-white p-6 rounded-2xl shadow-sm">
                            <h3 className="font-medium mb-2">Your Agent</h3>
                            <div className="flex items-center gap-3 mt-4">
                                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-sm font-medium relative">
                                    S
                                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-zinc-900"></div>
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Sarah Jenkins</p>
                                    <p className="text-xs text-zinc-400">Senior Agent</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Activity Feed */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col h-full">
                            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-zinc-900">Recent Activity</h2>
                                <Clock size={18} className="text-zinc-400" />
                            </div>

                            <div className="p-0 flex-1 overflow-y-auto">
                                {!user.activities || user.activities.length === 0 ? (
                                    <div className="p-12 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mb-4">
                                            <Activity size={24} className="text-zinc-300" />
                                        </div>
                                        <h3 className="text-zinc-900 font-medium mb-1">No activity yet</h3>
                                        <p className="text-sm text-zinc-500">When you inquire about properties or talk to your agent, it will appear here.</p>
                                        <Link to="/properties" className="mt-6 px-6 py-2 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-colors">
                                            Browse Properties
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-zinc-100">
                                        {user.activities.map((activity) => (
                                            <motion.div 
                                                key={activity.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="p-5 hover:bg-zinc-50/50 transition-colors flex items-start gap-4"
                                            >
                                                <div className="mt-0.5 p-2 bg-white rounded-full border border-zinc-100 shadow-sm">
                                                    {getActivityIcon(activity.type)}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-zinc-900 font-medium">{activity.description}</p>
                                                    <p className="text-xs text-zinc-500 mt-1">
                                                        {new Date(activity.date).toLocaleDateString(undefined, { 
                                                            weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                                                        })}
                                                    </p>
                                                </div>
                                                <button className="text-zinc-400 hover:text-zinc-900">
                                                    <ChevronRight size={18} />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
