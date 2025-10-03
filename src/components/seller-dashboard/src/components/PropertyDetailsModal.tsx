import React, { useState, useEffect } from "react";
import { Property } from "../types";
import {
  X,
  MapPin,
  Square,
  Bed,
  Bath,
  Car,
  Wifi,
  Shield,
  Trees,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  Edit,
  Trash2
} from "lucide-react";

interface PropertyDetailsModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (property) {
      setSelectedImageIndex(0);
    }
  }, [property]);

  if (!isOpen || !property) return null;

  const handleEdit = () => {
    if (onEdit) {
      onEdit(property.id);
    }
    onClose();
  };

  const handleDelete = () => {
    if (onDelete && window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
      onDelete(property.id);
    }
  };

  const formatPrice = (price: number, intent: string) => {
    if (!price) return "Price not specified";
    if (intent === 'rent') {
      return `₹${price?.toLocaleString()}`;
    }
    if (price >= 100000) {
      return `₹${(price / 100000)?.toFixed(1)}L`;
    }
    return `₹${price?.toLocaleString()}`;
  };

  const getImageSrc = (img: any) => {
    return typeof img === 'string' ? img : img?.url || img?.image || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800";
  };

  const amenityIcons: { [key: string]: any } = {
    'Swimming Pool': Wifi,
    'Garage': Car,
    'Garden': Trees,
    'Gym': Shield,
    'Parking': Car,
    'Security': Shield,
    'Elevator': Square,
    'Wifi': Wifi
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="w-full max-w-7xl mx-auto bg-white flex flex-col md:flex-row min-h-screen">
        {/* Left Side - Content */}
        <div className="w-full md:w-2/3 p-6 lg:p-8 space-y-6">
          {/* Header with Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => window.navigator.share ? window.navigator.share({title: property.title, url: window.location.href}) : navigator.clipboard.writeText(window.location.href)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              {onEdit && (
                <button
                  onClick={handleEdit}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              )}
              {onDelete && (
                <button
                  onClick={handleDelete}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              )}
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Image Carousel */}
          <div className="relative rounded-xl overflow-hidden mb-4">
            <img
              alt="Main property view"
              className="w-full h-96 object-cover"
              src={property.images && property.images.length > 0 ? getImageSrc(property.images[selectedImageIndex]) : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"}
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            
            {/* Navigation Arrows */}
            {property.images && property.images.length > 1 && (
              <>
                <button
                  onClick={() => {
                    const newIndex = selectedImageIndex > 0 ? selectedImageIndex - 1 : property.images.length - 1;
                    setSelectedImageIndex(newIndex);
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    const newIndex = selectedImageIndex < property.images.length - 1 ? selectedImageIndex + 1 : 0;
                    setSelectedImageIndex(newIndex);
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
            
            {/* Image Counter */}
            {property.images && property.images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium">
                {selectedImageIndex + 1} / {property.images.length}
              </div>
            )}
            
            {/* Dots Indicator */}
            {property.images && property.images.length > 1 && property.images.length <= 5 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {property.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      selectedImageIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Price and Details */}
          <div className="border-b border-gray-200">
            <div className="flex items-center justify-between py-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900">{formatPrice(property.price, property.listingIntent)}</h1>
                <p className="text-gray-600 mt-1">
                  {property.bhk} · {property.bathrooms || 2} baths · {property.area} sqft
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-8">
              <button 
                className={`py-3 border-b-2 font-bold transition-colors ${
                  activeTab === 'overview' 
                    ? 'border-blue-500 text-blue-500' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`py-3 border-b-2 font-medium transition-colors ${
                  activeTab === 'media' 
                    ? 'border-blue-500 text-blue-500' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('media')}
              >
                Media
              </button>
              <button 
                className={`py-3 border-b-2 font-medium transition-colors ${
                  activeTab === 'amenities' 
                    ? 'border-blue-500 text-blue-500' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab('amenities')}
              >
                Amenities
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">About this property</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {property.description || "This stunning property offers a perfect blend of modern design and comfortable living. Featuring spacious interiors, high-end finishes, and a beautifully landscaped outdoor area, it's an ideal home for families or those who love to entertain."}
              </p>

              <h2 className="text-2xl font-bold mb-4">Highlights</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {property.amenities?.slice(0, 6).map((amenity, index) => {
                  const IconComponent = amenityIcons[amenity] || Shield;
                  return (
                    <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <IconComponent className="w-6 h-6 text-blue-500" />
                      <span className="font-medium">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Property Media</h2>
              
              {/* Images Section */}
              {property.images && property.images.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-3">Images ({property.images.length})</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {property.images.map((img, index) => (
                      <img
                        key={index}
                        alt={`Property image ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                        src={getImageSrc(img)}
                        onClick={() => setSelectedImageIndex(index)}
                      />
                    ))}
                  </div>
                </div>
              )}
              
              {/* Videos Section */}
              {property.videos && property.videos.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Videos ({property.videos.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {property.videos.map((video, index) => {
                      const videoSrc = typeof video === 'string' ? video : video?.url || video?.video;
                      const thumbnailSrc = video?.thumbnail_url || video?.thumbnail;
                      return (
                        <div key={index} className="relative bg-gray-900 rounded-lg overflow-hidden">
                          <video
                            src={videoSrc}
                            poster={thumbnailSrc}
                            controls
                            className="w-full h-48 object-cover"
                            preload="metadata"
                          >
                            Your browser does not support the video tag.
                          </video>
                          {video?.title && (
                            <div className="absolute bottom-2 left-2 bg-black/75 text-white px-2 py-1 rounded text-xs">
                              {video.title}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              {(!property.images || property.images.length === 0) && (!property.videos || property.videos.length === 0) && (
                <p className="text-gray-500 text-center py-8">No media files available for this property.</p>
              )}
            </div>
          )}

          {activeTab === 'amenities' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">All Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.amenities?.map((amenity, index) => {
                  const IconComponent = amenityIcons[amenity] || Shield;
                  return (
                    <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <IconComponent className="w-6 h-6 text-blue-500" />
                      <span className="font-medium">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Actions */}
        <div className="w-full md:w-1/3 bg-gray-50 md:border-l border-gray-200 p-6 lg:p-8 flex flex-col space-y-8 min-h-screen">
          {/* Contact Agent */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Contact Agent</h3>
            <button className="w-full h-12 flex items-center justify-center rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors">
              <Phone className="w-5 h-5 mr-2" />
              Call
            </button>
            <button className="w-full h-12 flex items-center justify-center rounded-lg bg-blue-50 text-blue-500 font-bold hover:bg-blue-100 transition-colors">
              <Mail className="w-5 h-5 mr-2" />
              Email
            </button>
            <button className="w-full h-12 flex items-center justify-center rounded-lg bg-green-50 text-green-600 font-bold hover:bg-green-100 transition-colors">
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </button>
          </div>

          {/* Quick Actions */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="flex items-center justify-around text-center">
              <div className="flex flex-col items-center space-y-2 text-gray-600 hover:text-blue-500 cursor-pointer transition-colors">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50">
                  <Share2 className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Share</span>
              </div>
              {onEdit && (
                <div 
                  className="flex flex-col items-center space-y-2 text-gray-600 hover:text-blue-500 cursor-pointer transition-colors"
                  onClick={handleEdit}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50">
                    <Edit className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium">Edit</span>
                </div>
              )}
              {onDelete && (
                <div 
                  className="flex flex-col items-center space-y-2 text-gray-600 hover:text-red-500 cursor-pointer transition-colors"
                  onClick={handleDelete}
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-50">
                    <Trash2 className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium">Delete</span>
                </div>
              )}
            </div>
          </div>

          {/* Property Info */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-xl font-bold mb-4">Property Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Location</span>
                <span className="font-medium">{property.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type</span>
                <span className="font-medium capitalize">{property.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Area</span>
                <span className="font-medium">{property.area} sqft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <span className="font-medium capitalize">{property.status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsModal;