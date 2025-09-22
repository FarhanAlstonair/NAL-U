import React, { useState } from "react";
import { GitCompare, Plus, X, MapPin, Bed, Bath, Square, Car, Wifi, Dumbbell, Waves } from "lucide-react";
import { Button } from "../ui/button";

export function PropertyComparison() {
  const [selectedProperties, setSelectedProperties] = useState([
    {
      id: 1,
      title: "Luxury Villa in Gurgaon",
      location: "Sector 45, Gurgaon",
      price: "₹2.5 Cr",
      bedrooms: 4,
      bathrooms: 3,
      area: "3200 sq ft",
      parking: "2 Cars",
      image: "/api/placeholder/300/200",
      amenities: ["Swimming Pool", "Gym", "Garden", "Security"],
      pricePerSqFt: "₹7,812",
      possession: "Ready to Move",
      furnishing: "Semi-Furnished"
    },
    {
      id: 2,
      title: "Modern Apartment in Mumbai",
      location: "Bandra West, Mumbai",
      price: "₹1.8 Cr",
      bedrooms: 3,
      bathrooms: 2,
      area: "1800 sq ft",
      parking: "1 Car",
      image: "/api/placeholder/300/200",
      amenities: ["Gym", "Club House", "Wi-Fi", "Security"],
      pricePerSqFt: "₹10,000",
      possession: "Under Construction",
      furnishing: "Unfurnished"
    }
  ]);

  const recentlyViewed = [
    {
      id: 3,
      title: "Penthouse in Bangalore",
      location: "Koramangala, Bangalore",
      price: "₹3.2 Cr",
      bedrooms: 4,
      bathrooms: 4,
      area: "2800 sq ft",
      parking: "2 Cars",
      image: "/api/placeholder/300/200",
      amenities: ["Swimming Pool", "Gym", "Terrace Garden", "Security"],
      pricePerSqFt: "₹11,428",
      possession: "Ready to Move",
      furnishing: "Fully Furnished"
    },
    {
      id: 4,
      title: "Villa in Noida",
      location: "Sector 62, Noida",
      price: "₹1.9 Cr",
      bedrooms: 3,
      bathrooms: 3,
      area: "2400 sq ft",
      parking: "2 Cars",
      image: "/api/placeholder/300/200",
      amenities: ["Garden", "Security", "Power Backup"],
      pricePerSqFt: "₹7,916",
      possession: "Ready to Move",
      furnishing: "Semi-Furnished"
    }
  ];

  const addToComparison = (property: any) => {
    if (selectedProperties.length < 3) {
      setSelectedProperties([...selectedProperties, property]);
    }
  };

  const removeFromComparison = (propertyId: number) => {
    setSelectedProperties(selectedProperties.filter(p => p.id !== propertyId));
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'swimming pool':
        return <Waves className="w-4 h-4" />;
      case 'gym':
        return <Dumbbell className="w-4 h-4" />;
      case 'wi-fi':
        return <Wifi className="w-4 h-4" />;
      case 'parking':
        return <Car className="w-4 h-4" />;
      default:
        return <div className="w-4 h-4 bg-gray-300 rounded-full" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Property Comparison</h2>
          <p className="text-gray-600">Compare properties side by side to make informed decisions</p>
        </div>
        <div className="text-sm text-gray-600">
          {selectedProperties.length}/3 properties selected
        </div>
      </div>

      {/* Comparison Table */}
      {selectedProperties.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Property Details</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center min-w-[300px]">
                      <div className="relative">
                        <button
                          onClick={() => removeFromComparison(property.id)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <img 
                          src={property.image} 
                          alt={property.title}
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                        <h3 className="font-semibold text-gray-900 text-sm">{property.title}</h3>
                        <p className="text-xs text-gray-600">{property.location}</p>
                      </div>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Price</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <span className="text-lg font-bold text-[#0056D2]">{property.price}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Price per Sq Ft</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center text-sm text-gray-700">
                      {property.pricePerSqFt}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Bedrooms</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <Bed className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.bedrooms}</span>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Bathrooms</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <Bath className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.bathrooms}</span>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Area</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <Square className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.area}</span>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Parking</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <Car className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.parking}</span>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Possession</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center text-sm text-gray-700">
                      {property.possession}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Furnishing</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center text-sm text-gray-700">
                      {property.furnishing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">Amenities</td>
                  {selectedProperties.map((property) => (
                    <td key={property.id} className="px-6 py-4 text-center">
                      <div className="flex flex-wrap gap-1 justify-center">
                        {property.amenities.map((amenity, index) => (
                          <span key={index} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                            {getAmenityIcon(amenity)}
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recently Viewed Properties */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add from Recently Viewed</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentlyViewed.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-32 object-cover rounded-lg mb-3"
              />
              <h4 className="font-semibold text-gray-900 mb-1">{property.title}</h4>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{property.location}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg font-bold text-[#0056D2]">{property.price}</span>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Bed className="w-4 h-4" />
                  <span>{property.bedrooms}</span>
                  <Bath className="w-4 h-4" />
                  <span>{property.bathrooms}</span>
                </div>
              </div>
              <Button 
                size="sm" 
                className="w-full bg-[#0056D2] hover:bg-[#0041A3]"
                onClick={() => addToComparison(property)}
                disabled={selectedProperties.length >= 3 || selectedProperties.some(p => p.id === property.id)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add to Compare
              </Button>
            </div>
          ))}
        </div>
      </div>

      {selectedProperties.length === 0 && (
        <div className="text-center py-12">
          <GitCompare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties to compare</h3>
          <p className="text-gray-600">Add properties from your recently viewed list to start comparing</p>
        </div>
      )}
    </div>
  );
}