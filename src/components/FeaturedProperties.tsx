import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";

interface Property {
  id: number;
  title: string;
  location: string;
  beds: string | number;
  baths: string | number;
  area: string;
  price: string;
  imageUrl: string;
}

export function FeaturedProperties() {
  const navigate = useNavigate();
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [clickedHearts, setClickedHearts] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadRealProperties = async () => {
      try {
        setLoading(true);
        const sellProperties = await api.fetchSellProperties();
        console.log('Sell properties from API:', sellProperties);
        const formattedProperties = sellProperties.map((property: any) => ({
          id: property.id,
          title: property.title,
          location: `${property.locality}, ${property.city}`,
          beds: property.bedrooms || 'N/A',
          baths: property.bathrooms || 'N/A', 
          area: property.built_up_area ? `${property.built_up_area} sq ft` : 'N/A',
          price: formatPrice(parseFloat(property.sale_price)),
          imageUrl: property.photo || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
        }));
        console.log('Formatted properties:', formattedProperties);
        setAllProperties(formattedProperties);
      } catch (error) {
        console.log('Error loading properties:', error);
        setAllProperties([]);
      } finally {
        setLoading(false);
      }
    };
    loadRealProperties();
  }, []);

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${Math.round(price / 100000)} L`;
    if (price >= 1000) return `₹${Math.round(price / 1000)}K`;
    return `₹${price.toLocaleString()}`;
  };

  const handleViewMore = (id: number) => {
    console.log('Navigating to property with ID:', id);
    navigate(`/property/${id}`);
  };

  const refreshProperties = async () => {
    try {
      setLoading(true);
      console.log('Refreshing properties...');
      const sellProperties = await api.fetchSellProperties();
      const formattedProperties = sellProperties.map((property: any) => ({
        id: property.id,
        title: property.title,
        location: `${property.locality}, ${property.city}`,
        beds: property.bedrooms || 'N/A',
        baths: property.bathrooms || 'N/A', 
        area: property.built_up_area ? `${property.built_up_area} sq ft` : 'N/A',
        price: formatPrice(parseFloat(property.sale_price)),
        imageUrl: property.photo || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
      }));
      console.log('Refreshed properties:', formattedProperties);
      setAllProperties(formattedProperties);
    } catch (error) {
      console.log('Error refreshing properties:', error);
      setAllProperties([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-gray-50 featured-properties">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-center text-gray-800" id="featured-properties">Featured Properties</h2>
        <button 
          onClick={refreshProperties}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Refresh
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Loading properties...</p>
          </div>
        ) : allProperties.length > 0 ? allProperties.map((property: Property) => (
          <div key={property.id} className="bg-white rounded-2xl shadow-sm overflow-hidden relative border border-gray-100 flex flex-col h-[420px]">
            <div className="relative">
              <img src={property.imageUrl} alt={property.title} className="w-full h-48 object-cover" />
              <div className="absolute top-3 left-3 bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                NAL Verified
              </div>
              <div className="absolute top-3 right-3 bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                RIBL B+
              </div>
              <button 
                onClick={() => {
                  setClickedHearts(prev => new Set(prev).add(property.id));
                  setTimeout(() => navigate('/login'), 300);
                }}
                className="absolute bottom-3 right-3 bg-white p-2.5 rounded-full shadow-sm hover:scale-110 transition-transform group" 
                aria-label="Favorite"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-all duration-300 ${
                  clickedHearts.has(property.id) ? 'text-red-500 scale-125' : 'text-gray-400 hover:text-red-500'
                }`} fill={clickedHearts.has(property.id) ? '#ef4444' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                <div className="text-xl font-bold text-blue-600">{property.price}</div>
              </div>
              <p className="text-gray-500 text-sm mb-3 flex items-center">
                <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {property.location}
              </p>
              
              <div className="flex items-center space-x-5 text-gray-500 text-sm mb-4">
                <div className="flex items-center space-x-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 21V3h18v18H3zm16-2V5H5v14h14zM7 7h2v2H7V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zM7 11h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM7 15h10v2H7v-2z"/>
                  </svg>
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v10H7V7z"/>
                  </svg>
                  <span>{property.area}</span>
                </div>
              </div>
              
              <div className="mt-auto pt-2">
                <button 
                  onClick={() => handleViewMore(property.id)} 
                  className="bg-[#0056D2] hover:bg-[#0056D2]/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full" 
                >
                  View More
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">No properties available for sale at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
