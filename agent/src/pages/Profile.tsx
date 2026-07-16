import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { User, Phone, MapPin, Building2, Briefcase, Link as LinkIcon, Edit3 } from 'lucide-react';

export function Profile() {
    const { agent, login } = useAuth();
    
    // Basic Details
    const [name, setName] = useState(agent?.name || '');
    const [email, setEmail] = useState(agent?.email || '');
    const [phone, setPhone] = useState('');
    const [gender, setGender] = useState('');
    
    // Professional Details
    const [address, setAddress] = useState('');
    const [specialization, setSpecialization] = useState('Luxury Residential');
    const [experience, setExperience] = useState('5');
    const [bio, setBio] = useState('');
    
    // Social Links
    const [linkedin, setLinkedin] = useState('');
    const [twitter, setTwitter] = useState('');

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (agent) {
            // In a real app we'd save all these fields to the backend
            login({ ...agent, name, email });
            toast.success('Profile updated successfully');
        }
    };

    const handlePasswordChange = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newPassword = formData.get('newPassword') as string;
        const confirmPassword = formData.get('confirmPassword') as string;
        
        if (newPassword !== confirmPassword) {
            toast.error("New passwords don't match!");
            return;
        }
        
        toast.success("Password changed successfully!");
        e.currentTarget.reset();
    };

    return (
        <div className="max-w-5xl mx-auto pb-12">
            <h1 className="text-3xl font-light text-zinc-900 mb-2">Profile Settings</h1>
            <p className="text-zinc-500 mb-8">Manage your agent account details, contact information, and public profile.</p>

            <form onSubmit={handleSave} className="space-y-6">
                
                {/* Photo & Basic Info */}
                <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-8">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 flex items-center gap-2">
                        <User className="text-zinc-400" size={20} />
                        Personal Information
                    </h2>
                    
                    <div className="flex items-start gap-8 mb-8 border-b border-zinc-100 pb-8">
                        <div className="w-24 h-24 rounded-full bg-zinc-100 flex items-center justify-center overflow-hidden shrink-0 border-4 border-white shadow-lg">
                            {agent?.avatar ? (
                                <img src={agent.avatar} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-3xl font-medium text-zinc-400">{agent?.name?.charAt(0)}</span>
                            )}
                        </div>
                        <div>
                            <button type="button" className="bg-white border border-zinc-200 text-zinc-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-zinc-50 transition-colors mb-2">
                                Upload New Photo
                            </button>
                            <p className="text-xs text-zinc-500">JPG, GIF or PNG. Max size of 800K</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Full Name</label>
                            <input 
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Gender</label>
                            <select 
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors appearance-none"
                            >
                                <option value="" disabled>Select gender...</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="prefer-not-to-say">Prefer not to say</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-8">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 flex items-center gap-2">
                        <Phone className="text-zinc-400" size={20} />
                        Contact Details
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address</label>
                            <input 
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Phone Number</label>
                            <input 
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Full Address</label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                            <input 
                                type="text"
                                placeholder="123 Luxury Ave, Beverly Hills, CA 90210"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-11 pr-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                    </div>
                </div>

                {/* Professional Information */}
                <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-8">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 flex items-center gap-2">
                        <Briefcase className="text-zinc-400" size={20} />
                        Professional Profile
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Specialization</label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                                <select 
                                    value={specialization}
                                    onChange={(e) => setSpecialization(e.target.value)}
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-11 pr-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors appearance-none"
                                >
                                    <option value="Luxury Residential">Luxury Residential</option>
                                    <option value="Commercial">Commercial</option>
                                    <option value="Condos & Apartments">Condos & Apartments</option>
                                    <option value="Land & Development">Land & Development</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Years of Experience</label>
                            <input 
                                type="number"
                                min="0"
                                placeholder="e.g. 5"
                                value={experience}
                                onChange={(e) => setExperience(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Bio / About Me</label>
                        <div className="relative">
                            <Edit3 className="absolute left-4 top-4 text-zinc-400" size={18} />
                            <textarea 
                                rows={4}
                                placeholder="Write a short biography about your real estate career and achievements..."
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-11 pr-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors resize-none"
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-8">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 flex items-center gap-2">
                        <LinkIcon className="text-zinc-400" size={20} />
                        Social & Links
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">LinkedIn Profile</label>
                            <input 
                                type="url"
                                placeholder="https://linkedin.com/in/..."
                                value={linkedin}
                                onChange={(e) => setLinkedin(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700 mb-2">Twitter / X Profile</label>
                            <input 
                                type="url"
                                placeholder="https://twitter.com/..."
                                value={twitter}
                                onChange={(e) => setTwitter(e.target.value)}
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button type="button" className="px-6 py-3 rounded-xl font-medium text-zinc-600 hover:bg-zinc-100 transition-colors mr-3">
                        Cancel
                    </button>
                    <button type="submit" className="bg-zinc-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-zinc-800 transition-colors shadow-lg hover:shadow-xl active:scale-95">
                        Save Changes
                    </button>
                </div>
            </form>

            <form onSubmit={handlePasswordChange} className="mt-8 bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden p-8 space-y-6">
                <h2 className="text-lg font-medium text-zinc-900 mb-2 flex items-center gap-2">
                    Change Password
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Current Password</label>
                        <input 
                            type="password"
                            name="currentPassword"
                            required
                            placeholder="••••••••"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">New Password</label>
                        <input 
                            type="password"
                            name="newPassword"
                            required
                            placeholder="••••••••"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">Confirm New Password</label>
                        <input 
                            type="password"
                            name="confirmPassword"
                            required
                            placeholder="••••••••"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-900 focus:outline-none focus:border-zinc-400 transition-colors"
                        />
                    </div>
                </div>

                <div className="flex justify-start pt-4">
                    <button type="submit" className="bg-white border border-zinc-200 text-zinc-900 px-8 py-3 rounded-xl font-medium hover:bg-zinc-50 transition-colors active:scale-95">
                        Update Password
                    </button>
                </div>
            </form>
        </div>
    );
}
