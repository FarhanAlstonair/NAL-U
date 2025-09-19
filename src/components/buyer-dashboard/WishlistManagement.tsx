import React from "react";
import { Heart, MapPin, Bed, Bath, Square, Trash2, Eye, Share2 } from "lucide-react";
import { Button } from "../ui/button";

export function WishlistManagement() {
  const wishlistProperties = [
    {
      id: 1,
      title: "Luxury Villa in Gurgaon",
      location: "Sector 45, Gurgaon",
      price: "₹2.5 Cr",
      bedrooms: 4,
      bathrooms: 3,
      area: "3200 sq ft",
      image: "/api/placeholder/300/200",
      addedDate: "2024-12-20"
    },
    {
      id: 2,
      title: "Modern Apartment in Mumbai",
      location: "Bandra West, Mumbai",
      price: "₹1.8 Cr",
      bedrooms: 3,
      bathrooms: 2,
      area: "1800 sq ft",
      image: "/api/placeholder/300/200",
      addedDate: "2024-12-18"
    },
    {
      id: 3,
      title: "Penthouse in Bangalore",
      location: "Koramangala, Bangalore",
      price: "₹3.2 Cr",
      bedrooms: 4,
      bathrooms: 4,
      area: "2800 sq ft",
      image: "/api/placeholder/300/200",
      addedDate: "2024-12-15"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Wishlist Management</h2>
          <p className="text-gray-600">Manage your favorite properties</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">{wishlistProperties.length} properties</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {wishlistProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="relative">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Heart className="w-4 h-4 text-red-600 fill-current" />
              </button>
            </div>
            
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{property.title}</h3>
              
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{property.location}</span>
              </div>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-[#0056D2]">{property.price}</span>
                <span className="text-xs text-gray-500">Added {property.addedDate}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Bed className="w-4 h-4 mr-1" />
                  <span>{property.bedrooms} Bed</span>
                </div>
                <div className="flex items-center">
                  <Bath className="w-4 h-4 mr-1" />
                  <span>{property.bathrooms} Bath</span>
                </div>
                <div className="flex items-center">
                  <Square className="w-4 h-4 mr-1" />
                  <span>{property.area}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-[#0056D2] hover:bg-[#0041A3]">
                  <Eye className="w-4 h-4 mr-1" />
                  View Details
                </Button>
                <Button size="sm" variant="outline">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {wishlistProperties.length === 0 && (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties in wishlist</h3>
          <p className="text-gray-600">Start browsing properties to add them to your wishlist</p>
          <Button className="mt-4 bg-[#0056D2] hover:bg-[#0041A3]">
            Browse Properties
          </Button>
        </div>
      )}
    </div>
  );
}