import React from "react";
import { Search, MapPin, Filter, Clock, Bookmark, Trash2 } from "lucide-react";
import { Button } from "../ui/button";

export function SearchHistory() {
  const searchHistory = [
    {
      id: 1,
      query: "3BHK apartments in Mumbai",
      location: "Mumbai, Maharashtra",
      filters: { priceRange: "₹50L - ₹80L", bedrooms: "3", propertyType: "Apartment" },
      timestamp: "2024-12-20 14:30",
      resultsCount: 45,
      saved: true
    },
    {
      id: 2,
      query: "Villa in Gurgaon",
      location: "Gurgaon, Haryana",
      filters: { priceRange: "₹1Cr+", bedrooms: "4+", propertyType: "Villa" },
      timestamp: "2024-12-19 10:15",
      resultsCount: 23,
      saved: false
    },
    {
      id: 3,
      query: "2BHK flats near IT parks",
      location: "Bangalore, Karnataka",
      filters: { priceRange: "₹40L - ₹60L", bedrooms: "2", propertyType: "Apartment" },
      timestamp: "2024-12-18 16:45",
      resultsCount: 67,
      saved: true
    },
    {
      id: 4,
      query: "Luxury apartments in Noida",
      location: "Noida, Uttar Pradesh",
      filters: { priceRange: "₹70L - ₹1Cr", bedrooms: "3", propertyType: "Apartment" },
      timestamp: "2024-12-17 09:20",
      resultsCount: 34,
      saved: false
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Search History</h2>
          <p className="text-gray-600">Your recent property searches and saved filters</p>
        </div>
        <Button variant="outline" size="sm">
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All
        </Button>
      </div>

      <div className="space-y-4">
        {searchHistory.map((search) => (
          <div key={search.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Search className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900">{search.query}</h3>
                  {search.saved && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Saved</span>
                  )}
                </div>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{search.location}</span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Filter className="w-4 h-4 mr-1" />
                    <span>Price: {search.filters.priceRange}</span>
                  </div>
                  <span>•</span>
                  <span>Bedrooms: {search.filters.bedrooms}</span>
                  <span>•</span>
                  <span>Type: {search.filters.propertyType}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{search.timestamp}</span>
                    <span className="ml-4">{search.resultsCount} results found</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 ml-4">
                <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3]">
                  Search Again
                </Button>
                <Button size="sm" variant="outline">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Search Filters</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg text-center hover:border-[#0056D2] cursor-pointer transition-colors">
            <div className="text-2xl font-bold text-[#0056D2]">2BHK</div>
            <div className="text-sm text-gray-600">Apartments</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg text-center hover:border-[#0056D2] cursor-pointer transition-colors">
            <div className="text-2xl font-bold text-[#0056D2]">3BHK</div>
            <div className="text-sm text-gray-600">Apartments</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg text-center hover:border-[#0056D2] cursor-pointer transition-colors">
            <div className="text-2xl font-bold text-[#0056D2]">Villa</div>
            <div className="text-sm text-gray-600">Independent</div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg text-center hover:border-[#0056D2] cursor-pointer transition-colors">
            <div className="text-2xl font-bold text-[#0056D2]">₹50L+</div>
            <div className="text-sm text-gray-600">Budget</div>
          </div>
        </div>
      </div>

      {searchHistory.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No search history</h3>
          <p className="text-gray-600">Start searching for properties to see your history here</p>
          <Button className="mt-4 bg-[#0056D2] hover:bg-[#0041A3]">
            Start Searching
          </Button>
        </div>
      )}
    </div>
  );
}