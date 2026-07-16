import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Home } from 'lucide-react';
import toast from 'react-hot-toast';

export function Properties() {
    const { agent } = useAuth();
    
    // Mock local properties
    const [properties, setProperties] = useState([
        { id: 1, title: 'The Beverly Hills Mansion', price: '$12,500,000', addedBy: agent?.id, location: 'Beverly Hills, CA' },
        { id: 2, title: 'Modern Smart Home', price: '$4,200,000', addedBy: 'other-agent', location: 'Austin, TX' },
    ]);

    const handleAdd = () => {
        const newProp = {
            id: Date.now(),
            title: 'New Luxury Listing',
            price: '$0',
            addedBy: agent?.id,
            location: 'Unknown'
        };
        setProperties([...properties, newProp]);
        toast.success('Draft property created!');
    };

    const handleDelete = (id: number) => {
        setProperties(properties.filter(p => p.id !== id));
        toast.success('Property removed.');
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-light text-zinc-900 mb-2">Properties</h1>
                    <p className="text-zinc-500">Manage your active listings and view network properties.</p>
                </div>
                <button 
                    onClick={handleAdd}
                    className="bg-zinc-900 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 hover:bg-zinc-800 transition-colors"
                >
                    <Plus size={18} />
                    Add Listing
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(property => {
                    const isOwner = property.addedBy === agent?.id;
                    
                    return (
                        <div key={property.id} className="bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm flex flex-col">
                            <div className="h-48 bg-zinc-100 flex items-center justify-center relative">
                                <Home className="w-12 h-12 text-zinc-300" />
                                {!isOwner && (
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-zinc-500 uppercase tracking-widest">
                                        Network
                                    </div>
                                )}
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="font-medium text-zinc-900 truncate mb-1">{property.title}</h3>
                                <p className="text-sm text-zinc-500 mb-4">{property.location}</p>
                                
                                <div className="mt-auto flex items-center justify-between">
                                    <span className="font-medium text-zinc-900">{property.price}</span>
                                    
                                    {isOwner && (
                                        <button 
                                            onClick={() => handleDelete(property.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                            title="Remove Property"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
