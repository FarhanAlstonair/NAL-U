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
  urgent: boolean;
}

export function Properties() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true);
        const [sellProperties, urgentSaleProperties] = await Promise.all([
          api.fetchSellProperties(),
          api.fetchUrgentSaleProperties()
        ]);
        const allProperties = [...sellProperties, ...urgentSaleProperties];
        const formattedProperties = allProperties.map((property: any) => ({
          id: property.id,
          title: property.title,
          location: `${property.locality}, ${property.city}`,
          beds: property.bedrooms || 'N/A',
          baths: property.bathrooms || 'N/A',
          area: property.built_up_area ? `${property.built_up_area} sq ft` : 'N/A',
          price: formatPrice(parseFloat(property.sale_price || property.starting_bidding_price)),
          imageUrl: property.photo || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
          urgent: property.listing_type === 'urgent-sale'
        }));
        setProperties(formattedProperties);
      } catch (error) {
        console.error('Error loading properties:', error);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };
    loadProperties();
  }, []);

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${Math.round(price / 100000)} L`;
    if (price >= 1000) return `₹${Math.round(price / 1000)}K`;
    return `₹${price.toLocaleString()}`;
  };

  const handleViewMore = (id: number) => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-3xl font-bold mb-6">Properties</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">Loading properties...</p>
          </div>
        ) : properties.length > 0 ? properties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
            <div className="relative">
              <img src={property.imageUrl} alt={property.title} className="w-full h-48 object-cover" />
              <div className="absolute top-3 left-3 bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                NAL Verified
              </div>
              <div className="absolute top-3 right-3 bg-white text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                RIBL B+
              </div>
              {property.urgent && (
                <div className="absolute top-12 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded">
                  Urgent Sale
                </div>
              )}
              <button
                className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100 z-50"
                aria-label="Favorite"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{property.title}</h3>
              <p className="text-gray-600 text-sm">{property.location}</p>
              <div className="flex items-center space-x-4 mt-2 text-gray-600 text-sm">
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v10M16 7v10M12 7v10" />
                  </svg>
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18" />
                  </svg>
                  <span>{property.baths} Baths</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16" />
                  </svg>
                  <span>{property.area}</span>
                </div>
              </div>
              <div className="mt-3 text-blue-700 font-semibold">{property.price}</div>
              <button
                onClick={() => handleViewMore(property.id)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 z-50"
              >
                View More
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-500">No properties available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
