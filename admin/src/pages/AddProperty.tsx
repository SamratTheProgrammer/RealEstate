import { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, UploadCloud, X, Save } from 'lucide-react';

export function AddProperty() {
    const { id } = useParams();
    const isEditMode = !!id;
    const navigate = useNavigate();
    const [images, setImages] = useState<string[]>([]);
    
    // Form State
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        type: 'Sale',
        location: '',
        description: '',
        beds: '',
        baths: '',
        sqft: '',
        year: ''
    });

    useEffect(() => {
        if (isEditMode) {
            // Mock fetching existing property data
            setFormData({
                title: 'Modern Glass Villa',
                price: '4,500,000',
                type: 'Sale',
                location: 'Beverly Hills, CA',
                description: 'Experience unparalleled luxury in this modern glass villa.',
                beds: '4',
                baths: '3.5',
                sqft: '3200',
                year: '2023'
            });
            setImages(['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']);
        }
    }, [isEditMode]);
    
    // For mockup purposes, simulating an image upload delay
    const [isUploading, setIsUploading] = useState(false);

    const handleMockUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setIsUploading(true);
            setTimeout(() => {
                // Mock a successful upload by using a placeholder URL for visual representation
                setImages([...images, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']);
                setIsUploading(false);
            }, 1000);
        }
    };

    const removeImage = (indexToRemove: number) => {
        setImages(images.filter((_, idx) => idx !== indexToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Since there's no backend, just navigate back to properties
        navigate('/properties');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/properties" className="p-2 -ml-2 text-zinc-400 hover:text-zinc-900 transition-colors rounded-full hover:bg-zinc-100">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-semibold text-zinc-900">{isEditMode ? 'Edit Property' : 'Add New Property'}</h1>
                        <p className="text-zinc-500 text-sm mt-1">{isEditMode ? 'Update the details for this listing.' : 'Fill out the details to list a new property.'}</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        type="button" 
                        onClick={() => navigate('/properties')}
                        className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleSubmit}
                        className="px-4 py-2 flex items-center gap-2 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
                    >
                        <Save size={16} />
                        {isEditMode ? 'Update Property' : 'Save Property'}
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 border-b border-zinc-100 pb-4">Basic Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-zinc-700">Property Title</label>
                            <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Modern Glass Villa" required className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Price</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">$</span>
                                <input type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="4,500,000" required className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 pl-8 pr-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Property Type</label>
                            <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none appearance-none">
                                <option>Sale</option>
                                <option>Rent</option>
                            </select>
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-zinc-700">Location</label>
                            <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. Beverly Hills, CA" required className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-zinc-700">Description</label>
                            <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Describe the property features, neighborhood, etc." className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none resize-none"></textarea>
                        </div>
                    </div>
                </div>

                {/* Property Details */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 border-b border-zinc-100 pb-4">Features & Details</h2>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Bedrooms</label>
                            <input type="number" min="0" value={formData.beds} onChange={e => setFormData({...formData, beds: e.target.value})} placeholder="4" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Bathrooms</label>
                            <input type="number" min="0" step="0.5" value={formData.baths} onChange={e => setFormData({...formData, baths: e.target.value})} placeholder="3.5" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Square Feet</label>
                            <input type="number" min="0" value={formData.sqft} onChange={e => setFormData({...formData, sqft: e.target.value})} placeholder="3,200" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700">Year Built</label>
                            <input type="number" min="1800" max="2030" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} placeholder="2023" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none" />
                        </div>
                    </div>
                </div>

                {/* Media / Images */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-medium text-zinc-900 mb-6 border-b border-zinc-100 pb-4">Media</h2>
                    
                    <div className="space-y-4">
                        {/* Drag and Drop Zone */}
                        <div className="relative border-2 border-dashed border-zinc-200 rounded-xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors group">
                            <input 
                                type="file" 
                                multiple 
                                accept="image/*" 
                                onChange={handleMockUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                            />
                            <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-zinc-400 mb-3 group-hover:text-zinc-600 group-hover:scale-110 transition-all">
                                    <UploadCloud size={24} />
                                </div>
                                <p className="text-sm font-medium text-zinc-900">
                                    {isUploading ? "Uploading..." : "Click or drag images here"}
                                </p>
                                <p className="text-xs text-zinc-500 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                            </div>
                        </div>

                        {/* Image Preview Grid */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
                                {images.map((img, idx) => (
                                    <div key={idx} className="relative aspect-[4/3] rounded-lg overflow-hidden group border border-zinc-200">
                                        <img src={img} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button 
                                                type="button"
                                                onClick={() => removeImage(idx)}
                                                className="p-1.5 bg-white text-red-600 rounded-full hover:bg-red-50 transition-colors"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
}
