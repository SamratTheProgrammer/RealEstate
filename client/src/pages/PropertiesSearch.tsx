import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { portfolioData, PortfolioItem } from "../data/data";
import { PropertyModal } from "../components/property-modal";

export function PropertiesSearch() {
  const [selectedProperty, setSelectedProperty] = useState<PortfolioItem | null>(null);
  
  // Mock filter states
  const [priceRange, setPriceRange] = useState("Any");
  const [propertyType, setPropertyType] = useState("Any");
  const [bedrooms, setBedrooms] = useState("Any");

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-4 md:px-16 lg:px-24 xl:px-32 w-full">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full lg:w-1/4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 sticky top-28">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-zinc-100">
              <SlidersHorizontal size={20} className="text-zinc-700" />
              <h2 className="text-lg font-semibold text-zinc-900">Filters</h2>
            </div>

            <div className="flex flex-col gap-5">
              {/* Location Search */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-zinc-700">Location</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input type="text" placeholder="City, neighborhood..." className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
                </div>
              </div>

              {/* Price Range */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-zinc-700">Price Range</label>
                <select 
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  <option value="Any">Any Price</option>
                  <option value="0-1M">Under $1,000,000</option>
                  <option value="1M-3M">$1,000,000 - $3,000,000</option>
                  <option value="3M-5M">$3,000,000 - $5,000,000</option>
                  <option value="5M+">$5,000,000+</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-zinc-700">Property Type</label>
                <select 
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                >
                  <option value="Any">All Types</option>
                  <option value="House">House / Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>

              {/* Bedrooms */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-zinc-700">Bedrooms</label>
                <div className="flex gap-2">
                  {['Any', '1+', '2+', '3+', '4+'].map(num => (
                    <button 
                      key={num}
                      onClick={() => setBedrooms(num)}
                      className={`flex-1 py-2 text-sm rounded-md transition-colors ${bedrooms === num ? 'bg-zinc-900 text-white' : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-200'}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
              
              <button className="w-full bg-zinc-900 text-white font-medium py-3 rounded-lg mt-4 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
                <Search size={16} />
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-6">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-semibold text-zinc-900">Explore Properties</h1>
            <p className="text-sm text-zinc-500">{portfolioData.length} Results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {portfolioData.map((item, index) => (
                <motion.div key={item.id} 
                    onClick={() => setSelectedProperty(item)}
                    className="group flex flex-col gap-4 cursor-pointer bg-white p-3 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-all"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 320, damping: 70 }}
                >
                    <div className="relative overflow-hidden rounded-xl h-64 w-full bg-zinc-200">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-zinc-900 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                            {item.type}
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-1 px-2 pb-2">
                        <div className="flex justify-between items-start">
                            <h3 className="text-lg font-medium text-zinc-900 group-hover:text-zinc-700 transition-colors line-clamp-1">
                                {item.title}
                            </h3>
                            <span className="text-base font-semibold text-zinc-900 whitespace-nowrap ml-2">
                                {item.price}
                            </span>
                        </div>
                        <p className="text-sm text-zinc-500 flex items-center gap-1">
                            <MapPin size={14} />
                            {item.location}
                        </p>
                        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-zinc-50 text-sm text-zinc-600">
                           <span className="flex items-center gap-1 font-medium">{item.beds} <span className="text-zinc-400 font-normal">Beds</span></span>
                           <span className="flex items-center gap-1 font-medium">{item.baths} <span className="text-zinc-400 font-normal">Baths</span></span>
                           <span className="flex items-center gap-1 font-medium">{item.sqft} <span className="text-zinc-400 font-normal">SqFt</span></span>
                        </div>
                    </div>
                </motion.div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Property Details Modal */}
      <PropertyModal 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)} 
      />
    </div>
  );
}
