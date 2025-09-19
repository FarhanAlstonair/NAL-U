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
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const handleViewMore = (id: number) => {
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-center text-gray-800">Featured Properties</h2>
        <button 
          onClick={refreshProperties}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Refresh
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Loading properties...</p>
          </div>
        ) : allProperties.length > 0 ? allProperties.map((property: Property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden relative transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="relative">
              <img src={property.imageUrl} alt={property.title} className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110" />
              <div className="absolute top-3 left-3 bg-teal-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                NAL Verified
              </div>
              <div className="absolute top-3 right-3 bg-white text-xs font-semibold px-3 py-1 rounded-full shadow-md border">
                RIBL A+
              </div>
              <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 hover:shadow-xl transition-all duration-200" aria-label="Favorite">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 hover:text-red-500 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{property.title}</h3>
              <p className="text-gray-500 text-sm mb-3">{property.location}</p>
              <div className="flex items-center justify-between mt-3 text-gray-600 text-sm mb-4">
                <div className="flex items-center space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>{property.baths} Baths</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>{property.area}</span>
                </div>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-4">{property.price}</div>
              <button onClick={() => handleViewMore(property.id)} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-2 border-orange-400 flex justify-center items-center space-x-2">
                <span>View More</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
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
