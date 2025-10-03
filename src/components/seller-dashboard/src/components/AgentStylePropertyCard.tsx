import React from 'react';
import { Property } from '../types';
import { MapPin, Bed, Bath, Square, Calendar, Eye, Trash2, Heart, Share2 } from 'lucide-react';

interface AgentStylePropertyCardProps {
  property: Property;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const AgentStylePropertyCard: React.FC<AgentStylePropertyCardProps> = ({
  property,
  onView,
  onEdit,
  onDelete
}) => {

  // ✅ Indian Price Formatter
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(1)} Cr`; // Crores
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)} L`; // Lakhs
    } else {
      return `₹${price.toLocaleString('en-IN')}`; // Show full number with Indian commas
    }
  };

  const getStatusBadge = (listingIntent: string, biddingEnabled?: boolean) => {
    if (biddingEnabled || listingIntent === 'bidding') return 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-800 border border-indigo-300 font-bold tracking-wide';
    switch (listingIntent) {
      case 'urgent-sale': return 'bg-gradient-to-r from-red-50 to-orange-50 text-red-800 border border-red-300 font-bold tracking-wide';
      case 'rent': return 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-800 border border-blue-300 font-bold tracking-wide';
      case 'sale':
      case 'sell': return 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border border-green-300 font-bold tracking-wide';
      default: return 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border border-green-300 font-bold tracking-wide';
    }
  };

  const getStatusText = (listingIntent: string, biddingEnabled?: boolean) => {
    console.log('Tag Debug - listingIntent:', listingIntent, 'biddingEnabled:', biddingEnabled);
    if (biddingEnabled || listingIntent === 'bidding') return '🔥 LIVE AUCTION';
    switch (listingIntent) {
      case 'urgent-sale': return '⚡ URGENT SALE';
      case 'rent': return '🏠 FOR RENT';
      case 'sale':
      case 'sell': return '💰 FOR SALE';
      default: return '💰 FOR SALE';
    }
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            (property.images && property.images.length > 0) 
              ? (typeof property.images[0] === 'string' ? property.images[0] : property.images[0]?.url || property.images[0]?.image)
              : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
          }
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80";
          }}
        />
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm ${getStatusBadge(property.listingIntent, property.biddingEnabled)}`}>
          {getStatusText(property.listingIntent, property.biddingEnabled)}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md">
            <Heart className="w-5 h-5 text-gray-700" />
          </button>
          <button className="w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md">
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Title & Location */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <MapPin className="w-4 h-4 mr-1 text-gray-500" />
            <span className="line-clamp-1">{property.city}, {property.state}</span>
          </div>
          <div className="text-2xl font-extrabold text-indigo-700">
            {formatPrice(property.price)}
            {property.listingIntent === 'rent' && <span className="text-sm font-normal text-gray-600"> /month</span>}
          </div>
        </div>

        {/* Property Features */}
        <div className="flex items-center justify-between mb-4 py-2 px-3 bg-gray-50 rounded-lg">
          {property.bhk && (
            <div className="flex items-center gap-1 text-sm text-gray-700">
              <Bed className="w-4 h-4 text-indigo-600" />
              <span>{property.bhk} BHK</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-sm text-gray-700">
            <Bath className="w-4 h-4 text-blue-600" />
            <span>2</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-700">
            <Square className="w-4 h-4 text-green-600" />
            <span>{property.area} sqft</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{new Date(property.createdAt).getFullYear()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onView(property.id)}
            className="flex-1 px-4 py-2 text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-medium"
          >
            View Details
          </button>

          <button 
            onClick={() => onDelete(property.id)}
            className="px-3 py-2 border border-red-300 hover:bg-red-50 text-red-600 rounded-lg text-sm font-medium transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Stats */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>{property.views} views</span>
          <span>Listed {new Date(property.createdAt).toLocaleDateString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};

export default AgentStylePropertyCard;
