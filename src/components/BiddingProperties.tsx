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
  const [clickedHearts, setClickedHearts] = useState<Set<number>>(new Set());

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
    navigate(`/property/${id}`);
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {urgentSaleProperties.length > 0 ? urgentSaleProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-2xl shadow-sm overflow-hidden relative border border-gray-100 flex flex-col h-[480px]">
            <div className="relative">
              <img 
                src={property.photo || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"} 
                alt={property.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="absolute top-3 left-3 bg-white text-black text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                NAL Verified
              </div>
              <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                Urgent Sale
              </div>
              <button
                onClick={() => {
                  setClickedHearts(prev => new Set(prev).add(property.id));
                  setTimeout(() => navigate('/login'), 300);
                }}
                className="absolute bottom-3 right-3 bg-white p-2.5 rounded-full shadow-sm hover:scale-110 transition-transform group"
                aria-label="Favorite"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-5 w-5 transition-all duration-300 ${
                    clickedHearts.has(property.id) ? 'text-red-500 scale-125' : 'text-gray-400 hover:text-red-500'
                  }`}
                  fill={clickedHearts.has(property.id) ? '#ef4444' : 'none'}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                <div className="text-xl font-bold text-orange-600">
                  {property.sale_price >= 10000000 
                    ? `₹${(property.sale_price / 10000000).toFixed(1)} Cr`
                    : property.sale_price >= 100000
                    ? `₹${(property.sale_price / 100000).toFixed(0)} L`
                    : property.sale_price >= 1000
                    ? `₹${Math.round(property.sale_price / 1000)}K`
                    : `₹${property.sale_price.toLocaleString()}`
                  }
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-3 flex items-center">
                <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {property.locality}, {property.city}
              </p>
              
              <div className="flex items-center space-x-5 text-gray-500 text-sm mb-3">
                <div className="flex items-center space-x-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 21V3h18v18H3zm16-2V5H5v14h14zM7 7h2v2H7V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zM7 11h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM7 15h10v2H7v-2z"/>
                  </svg>
                  <span>2 Beds</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v10H7V7z"/>
                  </svg>
                  <span>1,100 sq ft</span>
                </div>
              </div>
              
              <div className="text-xs text-gray-600 bg-orange-50 px-3 py-2 rounded-lg mb-4">
                <span className="text-orange-600 font-medium">Time Left:</span> <span className="font-mono">{timeLeft[property.id] || "Loading..."}</span>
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
            <p className="text-gray-500">No urgent sale properties available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
