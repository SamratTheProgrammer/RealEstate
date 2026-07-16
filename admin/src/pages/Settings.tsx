import { Save, User, Bell, Lock } from 'lucide-react';
import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

export function Settings() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const url = URL.createObjectURL(e.target.files[0]);
            setProfilePhoto(url);
        }
    };

    return (
        <div className="space-y-6 flex flex-col h-full max-w-5xl mx-auto w-full">
            <div>
                <h1 className="text-2xl font-semibold text-zinc-900">Settings</h1>
                <p className="text-zinc-500 text-sm mt-1">Manage your account and platform preferences</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Sidebar Navigation */}
                <div className="w-full md:w-64 flex flex-col gap-1 shrink-0">
                    <button 
                        onClick={() => setActiveTab('profile')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
                    >
                        <User size={18} />
                        Profile Settings
                    </button>
                    <button 
                        onClick={() => setActiveTab('security')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'security' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
                    >
                        <Lock size={18} />
                        Security
                    </button>
                    <button 
                        onClick={() => setActiveTab('notifications')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'notifications' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-50'}`}
                    >
                        <Bell size={18} />
                        Notifications
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 w-full bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
                    
                    {activeTab === 'profile' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900">Profile Information</h2>
                                <p className="text-sm text-zinc-500 mt-1">Update your account's profile information and email address.</p>
                            </div>
                            
                            <div className="flex items-center gap-6 pb-6 border-b border-zinc-100">
                                <div className="w-20 h-20 rounded-full bg-zinc-900 text-white flex items-center justify-center text-2xl font-semibold shadow-sm overflow-hidden">
                                    {profilePhoto ? (
                                        <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        user?.name ? user.name.substring(0, 2).toUpperCase() : "AD"
                                    )}
                                </div>
                                <div className="flex gap-3">
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        ref={fileInputRef} 
                                        onChange={handlePhotoChange} 
                                        className="hidden" 
                                    />
                                    <button 
                                        onClick={() => fileInputRef.current?.click()}
                                        className="px-4 py-2 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors"
                                    >
                                        Change Photo
                                    </button>
                                    <button 
                                        onClick={() => setProfilePhoto(null)}
                                        className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <form className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-700">First Name</label>
                                        <input type="text" defaultValue={user?.name?.split(' ')[0] || "Admin"} className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-700">Last Name</label>
                                        <input type="text" defaultValue={user?.name?.split(' ').slice(1).join(' ') || "User"} className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                    </div>
                                    <div className="col-span-1 md:col-span-2">
                                        <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address</label>
                                        <input type="email" defaultValue={user?.email || "admin@estate.com"} className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                    </div>
                                </div>
                                <div className="pt-4 flex justify-end">
                                    <button type="button" className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                        <Save size={16} />
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900">Update Password</h2>
                                <p className="text-sm text-zinc-500 mt-1">Ensure your account is using a long, random password to stay secure.</p>
                            </div>
                            
                            <form className="space-y-5 max-w-md">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-700">Current Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-700">New Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-700">Confirm Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                                </div>
                                <div className="pt-4 flex justify-start">
                                    <button type="button" className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors">
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div>
                                <h2 className="text-lg font-medium text-zinc-900">Email Notifications</h2>
                                <p className="text-sm text-zinc-500 mt-1">Manage what alerts you receive via email.</p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { title: 'New Leads', desc: 'Receive an email when a new client submits an inquiry.' },
                                    { title: 'Property Updates', desc: 'Receive emails when a property status changes.' },
                                    { title: 'Marketing', desc: 'Receive news, updates, and promotional content.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between py-4 border-b border-zinc-100 last:border-0">
                                        <div>
                                            <p className="text-sm font-medium text-zinc-900">{item.title}</p>
                                            <p className="text-sm text-zinc-500 mt-0.5">{item.desc}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked={i < 2} />
                                            <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-900"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
