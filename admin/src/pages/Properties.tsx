import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';

export function Properties() {
    const navigate = useNavigate();
    const [properties, setProperties] = useState([
        { id: 1, title: 'Modern Glass Villa', location: 'Beverly Hills, CA', price: '$4,500,000', type: 'Sale', status: 'Active' },
        { id: 2, title: 'Minimalist City Apartment', location: 'Manhattan, NY', price: '$2,100,000', type: 'Sale', status: 'Pending' },
        { id: 3, title: 'Luxury Lakehouse', location: 'Lake Tahoe, NV', price: '$3,200,000', type: 'Sale', status: 'Active' },
        { id: 4, title: 'Contemporary Penthouse', location: 'Miami Beach, FL', price: '$5,800,000', type: 'Sale', status: 'Sold' },
    ]);

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this property?')) {
            setProperties(properties.filter(p => p.id !== id));
        }
    };

    return (
        <div className="space-y-6 flex flex-col h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-zinc-900">Properties</h1>
                    <p className="text-zinc-500 text-sm mt-1">Manage your real estate listings</p>
                </div>
                <Link 
                    to="/properties/add" 
                    className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors w-fit flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add Property
                </Link>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm flex-1 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-zinc-200 flex items-center justify-between">
                    <div className="relative w-full max-w-md">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                        <input 
                            type="text" 
                            placeholder="Search properties..." 
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-zinc-50/50 text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-6 py-4 font-medium">Property Details</th>
                                <th className="px-6 py-4 font-medium">Location</th>
                                <th className="px-6 py-4 font-medium">Price</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Type</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {properties.map((prop) => (
                                <tr key={prop.id} className="hover:bg-zinc-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-zinc-900">{prop.title}</p>
                                        <p className="text-xs text-zinc-500 mt-0.5">ID: #00{prop.id}</p>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-600">{prop.location}</td>
                                    <td className="px-6 py-4 font-medium text-zinc-900">{prop.price}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium
                                            ${prop.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 
                                              prop.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 
                                              'bg-zinc-100 text-zinc-600'}`}
                                        >
                                            {prop.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-600">{prop.type}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => navigate(`/properties/edit/${prop.id}`)} className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(prop.id)} className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
