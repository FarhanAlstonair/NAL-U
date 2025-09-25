import React, { useState } from "react";
import { Property } from "../types";
import {
  X,
  MapPin,
  Bed,
  Bath,
  Square,
  Calendar,
  Eye,
  Share2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Phone,
  Mail,
  Play,
  Globe,
} from "lucide-react";

interface PropertyDetailsModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (id: string) => void;
}

const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  isOpen,
  onClose,
  onEdit,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLiked, setIsLiked] = useState(false);
  const [videos, setVideos] = useState<any[]>([]);

  React.useEffect(() => {
    if (property?.id) {
      console.log('Fetching media for property ID:', property.id);
      fetch(`http://localhost:8000/api/listings/${property.id}/media/`)
        .then(res => {
          console.log('API Response status:', res.status);
          return res.json();
        })
        .then(data => {
          console.log('Media data received:', data);
          console.log('Videos found:', data.videos?.length || 0);
          setVideos(data.videos || []);
        })
        .catch(err => console.error('Error fetching videos:', err));
    }
  }, [property?.id]);

  if (!isOpen || !property) return null;

  const images =
    property.images && property.images.length > 0
      ? property.images.map((img) =>
          typeof img === "string" ? img : img.url || img.image
        )
      : [
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
        ];

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-6xl w-full shadow-2xl overflow-hidden">
          {/* Image Carousel */}
          <div className="relative h-80 md:h-[480px] bg-gray-900">
            <img
              src={images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
              </>
            )}

            {/* Top Actions */}
            <div className="absolute top-5 left-5 right-5 flex justify-between">
              <div className="flex gap-3">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="w-11 h-11 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isLiked ? "fill-red-500 text-red-500" : "text-gray-700"
                    }`}
                  />
                </button>
                <button className="w-11 h-11 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110">
                  <Share2 className="w-6 h-6 text-gray-700" />
                </button>
              </div>
              <button
                onClick={onClose}
                className="w-11 h-11 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentImageIndex
                      ? "bg-white scale-125 shadow-md"
                      : "bg-white/50"
                  }`}
                />
              ))}
            </div>

            {/* Status Badge */}
            <div
              className={`absolute bottom-5 left-5 px-4 py-1.5 rounded-full text-sm font-semibold shadow-md ${
                property.listingIntent === "urgent-sale"
                  ? "bg-red-600 text-white"
                  : property.listingIntent === "rent"
                  ? "bg-blue-600 text-white"
                  : "bg-green-600 text-white"
              }`}
            >
              {property.listingIntent === "urgent-sale"
                ? "Urgent Sale"
                : property.listingIntent === "rent"
                ? "For Rent"
                : "For Sale"}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-10">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  <span className="text-sm md:text-base truncate">
                    {property.address}, {property.city}, {property.state}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-gray-500">
                  <span>Property ID: #{property.id}</span>
                  <span className="hidden md:block">•</span>
                  <span>
                    Listed: {new Date(property.createdAt).toLocaleDateString()}
                  </span>
                  <span className="hidden md:block">•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" /> {property.views} views
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  ₹{(property.price / 100000).toFixed(1)}L
                  {property.listingIntent === "rent" && (
                    <span className="text-base font-normal text-gray-600">
                      {" "}
                      /month
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  ₹
                  {Math.round(property.price / property.area).toLocaleString()}
                  /sqft
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {property.bhk && (
                <div className="bg-gray-50 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition">
                  <Bed className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-900">
                    {property.bhk.replace(" BHK", "")}
                  </div>
                  <div className="text-xs text-gray-600">Bedrooms</div>
                </div>
              )}
              <div className="bg-gray-50 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition">
                <Bath className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900">
                  {property.bathrooms || 2}
                </div>
                <div className="text-xs text-gray-600">Bathrooms</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition">
                <Square className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900">
                  {property.area}
                </div>
                <div className="text-xs text-gray-600">Sq Ft</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition">
                <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-xl font-bold text-gray-900">2024</div>
                <div className="text-xs text-gray-600">Built</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8 overflow-x-auto scrollbar-hide">
                {["overview", "details", "location", "gallery"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mb-10">
              {activeTab === "overview" && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Description
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    {property.description ||
                      "This stunning property offers luxurious living with premium finishes and modern design. Perfect for families seeking comfort and elegance."}
                  </p>
                </div>
              )}

              {activeTab === "gallery" && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Property Gallery
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className="relative group cursor-pointer rounded-lg overflow-hidden"
                      >
                        <img
                          src={img}
                          alt={`Property ${idx + 1}`}
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100">
                          View
                        </div>
                      </div>
                    ))}
                    {videos.map((video, idx) => (
                      <div key={`video-${idx}`} className="relative group cursor-pointer rounded-lg overflow-hidden">
                        <video className="w-full h-32 object-cover" controls>
                          <source src={`http://localhost:8000${video.url}`} type="video/mp4" />
                        </video>
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                          VIDEO
                        </div>
                      </div>
                    ))}

                  </div>
                </div>
              )}
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">
                Interested in this property?
              </h3>
              <p className="text-blue-100 mb-4 text-sm">
                Contact the owner for more details or to schedule a visit.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button className="bg-white/20 hover:bg-white/30 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition">
                  <Phone className="w-4 h-4" />
                  Call Now
                </button>
                <button className="bg-white/20 hover:bg-white/30 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition">
                  <Mail className="w-4 h-4" />
                  Send Email
                </button>
              </div>
              {onEdit && (
                <button
                  onClick={() => onEdit(property.id)}
                  className="w-full bg-white text-blue-600 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition"
                >
                  Edit Property Details
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Quick Contact (Mobile only) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-3 flex md:hidden gap-3">
        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2">
          <Phone className="w-4 h-4" /> Call
        </button>
        <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg flex items-center justify-center gap-2">
          <Mail className="w-4 h-4" /> Email
        </button>
      </div>
    </div>
  );
};

export default PropertyDetailsModal;
