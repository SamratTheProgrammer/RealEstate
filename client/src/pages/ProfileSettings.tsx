import React, { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { UserCircle, Mail, Phone, MapPin, Camera } from "lucide-react";
import toast from "react-hot-toast";

export function ProfileSettings() {
  const { user, updateUser, logout } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-zinc-500">Please log in to view your profile.</p>
      </div>
    );
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const url = URL.createObjectURL(file);
          updateUser({ photoUrl: url });
      }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      updateUser({
          name: formData.get('name') as string,
          email: formData.get('email') as string,
          phone: formData.get('phone') as string,
          address: formData.get('address') as string,
          income: formData.get('income') as string,
          mortgageAmount: formData.get('mortgageAmount') as string,
          employmentStatus: formData.get('employmentStatus') as string,
          loanType: formData.get('loanType') as string,
      });
      toast.success('Profile & Financial details updated successfully!');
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
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-4 md:px-16 lg:px-24 xl:px-32 w-full">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold text-zinc-900 mb-8">Account Settings</h1>
        
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          
          <div className="p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-center gap-8 mb-10 pb-10 border-b border-zinc-100">
                <div className="relative group">
                    <div className="h-24 w-24 rounded-full overflow-hidden bg-zinc-100 border-4 border-white shadow-md flex items-center justify-center">
                        {user.photoUrl ? (
                            <img src={user.photoUrl} alt="Profile" className="h-full w-full object-cover" />
                        ) : (
                            <UserCircle size={64} className="text-zinc-300" strokeWidth={1} />
                        )}
                    </div>
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-sm border border-zinc-200 text-zinc-600 hover:text-zinc-900 transition-colors"
                    >
                        <Camera size={16} />
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handlePhotoChange} 
                        accept="image/*" 
                        className="hidden" 
                    />
                </div>
                <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-semibold text-zinc-900">{user.name}</h2>
                    <p className="text-zinc-500">{user.email}</p>
                </div>
                <div className="sm:ml-auto">
                    <button 
                        onClick={() => { logout(); window.location.href = '/'; }}
                        className="px-6 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors"
                    >
                        Sign Out
                    </button>
                </div>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                            <UserCircle size={16} className="text-zinc-400" />
                            Full Name
                        </label>
                        <input name="name" defaultValue={user.name} required className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                            <Mail size={16} className="text-zinc-400" />
                            Email Address
                        </label>
                        <input name="email" type="email" defaultValue={user.email} required className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                            <Phone size={16} className="text-zinc-400" />
                            Phone Number
                        </label>
                        <input name="phone" type="tel" defaultValue={user.phone} placeholder="+1 (555) 000-0000" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                            <MapPin size={16} className="text-zinc-400" />
                            Primary Address
                        </label>
                        <input name="address" defaultValue={user.address} placeholder="123 Main St, City, Country" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-zinc-100">
                    <h3 className="text-lg font-medium text-zinc-900 mb-6">Financial & Background Details <span className="text-sm text-zinc-400 font-normal ml-2">(Optional)</span></h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-zinc-700">Annual Income Range</label>
                            <select name="income" defaultValue={user.income || ""} className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
                                <option value="" disabled>Select Range</option>
                                <option value="Under $50k">Under $50,000</option>
                                <option value="$50k - $100k">$50,000 - $100,000</option>
                                <option value="$100k - $250k">$100,000 - $250,000</option>
                                <option value="$250k+">$250,000+</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-zinc-700">Pre-approved Mortgage Amount</label>
                            <input name="mortgageAmount" defaultValue={user.mortgageAmount} placeholder="e.g. $500,000" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-zinc-700">Employment Status</label>
                            <select name="employmentStatus" defaultValue={user.employmentStatus || ""} className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
                                <option value="" disabled>Select Status</option>
                                <option value="Employed">Employed (Full-time)</option>
                                <option value="Self-employed">Self-employed</option>
                                <option value="Retired">Retired</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-zinc-700">Preferred Loan Type</label>
                            <select name="loanType" defaultValue={user.loanType || ""} className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900">
                                <option value="" disabled>Select Loan Type</option>
                                <option value="Conventional">Conventional</option>
                                <option value="FHA">FHA</option>
                                <option value="VA">VA</option>
                                <option value="Cash">All Cash / No Loan</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <button type="submit" className="px-8 py-3 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition-colors">
                        Save Changes
                    </button>
                </div>
            </form>

            <form onSubmit={handlePasswordChange} className="mt-12 pt-8 border-t border-zinc-100 flex flex-col gap-6">
                <h3 className="text-lg font-medium text-zinc-900 mb-2">Change Password</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700">Current Password</label>
                        <input type="password" name="currentPassword" required className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" placeholder="••••••••" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700">New Password</label>
                        <input type="password" name="newPassword" required className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" placeholder="••••••••" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-zinc-700">Confirm New Password</label>
                        <input type="password" name="confirmPassword" required className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" placeholder="••••••••" />
                    </div>
                </div>

                <div className="mt-2 flex justify-start">
                    <button type="submit" className="px-8 py-3 bg-white border border-zinc-200 text-zinc-900 rounded-lg font-medium hover:bg-zinc-50 transition-colors">
                        Update Password
                    </button>
                </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
