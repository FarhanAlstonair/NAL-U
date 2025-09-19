import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";

interface UrgentSaleProperty {
  id: number;
  title: string;
  locality: string;
  city: string;
  sale_price: number;
  urgent_sale_end_date?: string;
  urgent_sale_end_time?: string;
  photo?: string;
  images?: string[];
}

function formatTimeLeft(timeLeftMs: number) {
  if (timeLeftMs <= 0) return "Ended";
  const totalSeconds = Math.floor(timeLeftMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

export function BiddingProperties() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState<{ [key: number]: string }>({});
  const [urgentSaleProperties, setUrgentSaleProperties] = useState<UrgentSaleProperty[]>([]);

  useEffect(() => {
    const loadUrgentSales = async () => {
      const properties = await api.fetchUrgentSaleProperties();
      setUrgentSaleProperties(properties);
    };
    loadUrgentSales();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLeft: { [key: number]: string } = {};
      urgentSaleProperties.forEach((property) => {
        if (property.urgent_sale_end_date && property.urgent_sale_end_time) {
          const endDateTime = new Date(`${property.urgent_sale_end_date}T${property.urgent_sale_end_time}`);
          const diff = endDateTime.getTime() - new Date().getTime();
          newTimeLeft[property.id] = formatTimeLeft(diff);
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(interval);
  }, [urgentSaleProperties]);

  const handleViewMore = (id: number) => {
    navigate(`/bidding-property/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-white">
      <h2 className="text-3xl font-bold mb-4 text-center text-gray-900 flex items-center justify-center space-x-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span>Live Auctions</span>
      </h2>
      <p className="text-center text-gray-600 mb-8">
        Bid on premium properties and get the best deals through our transparent auction process
      </p>
      <div className="grid grid-cols-2 gap-8">
        {urgentSaleProperties.length > 0 ? urgentSaleProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
            <div className="relative">
              <img 
                src={property.photo || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"} 
                alt={property.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="absolute top-3 left-3 flex space-x-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full shadow-md bg-teal-500 text-white">
                  NAL Verified
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full shadow-md bg-green-500 text-white">
                  Live
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-white text-xs font-semibold px-3 py-1 rounded-full shadow-md border">
                AUCTION
              </div>
              <button
                className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 hover:shadow-xl transition-all duration-200"
                aria-label="Favorite"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600 hover:text-red-500 transition-colors duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{property.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{property.locality}, {property.city}</p>
              <div className="text-base font-semibold text-orange-600 mb-2">
                Starting Bid: ₹{(property.sale_price / 10000000).toFixed(1)} Cr
              </div>
              <div className="text-sm text-gray-700 mb-4">
                Time Left: <span className="font-mono">{timeLeft[property.id] || "Loading..."}</span>
              </div>
              <button
                onClick={() => handleViewMore(property.id)}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 rounded font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow hover:shadow-lg transform hover:-translate-y-1"
              >
                View More
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-2 text-center py-8">
            <p className="text-gray-500">No urgent sale properties available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
