import React from 'react';
import { MapPin } from 'lucide-react';

interface GoogleMapProps {
  address?: string;
  coordinates?: { lat: number; lng: number };
  onLocationSelect?: (location: { lat: number; lng: number }) => void;
  height?: string;
}

export const GoogleMap: React.FC<GoogleMapProps> = ({ 
  address, 
  coordinates, 
  onLocationSelect, 
  height = '300px' 
}) => {
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onLocationSelect) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Mock coordinates based on click position
      const lat = 12.9716 + (0.5 - y / rect.height) * 0.01;
      const lng = 77.5946 + (x / rect.width - 0.5) * 0.01;
      
      onLocationSelect({ lat, lng });
    }
  };

  return (
    <div 
      className="w-full bg-gradient-to-br from-blue-50 to-green-50 border border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:from-blue-100 hover:to-green-100 transition-colors relative overflow-hidden"
      style={{ height }}
      onClick={handleMapClick}
    >
      {/* Mock map grid */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="text-center text-gray-600 z-10">
        <MapPin className="w-8 h-8 mx-auto mb-2 text-[#2B256D]" />
        <div className="text-lg font-medium mb-2">Interactive Map</div>
        <div className="text-sm">Click to set location</div>
        {coordinates && (
          <div className="text-xs mt-2 text-green-600 bg-white px-2 py-1 rounded">
            📍 {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
          </div>
        )}
        {address && (
          <div className="text-xs mt-1 text-gray-500 bg-white px-2 py-1 rounded max-w-xs truncate">
            {address}
          </div>
        )}
      </div>
    </div>
  );
};