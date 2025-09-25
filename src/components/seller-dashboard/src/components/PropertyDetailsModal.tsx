import React, { useState, useEffect } from "react";
import { Property } from "../types";
import {
  X,
  MapPin,
  Square,
  Bed,
  Calendar,
  Building2,
  Edit,
  Trash2,
  Share2,
  Play,
  Bath,
  Car,
  Wifi,
  Shield,
  Zap,
  Trees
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
  const [videos, setVideos] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMedia, setSelectedMedia] = useState<{type: 'image' | 'video', src: string, index: number} | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  useEffect(() => {
    if (property?.id) {
      console.log('Fetching videos for property ID:', property.id);
      
      // Try multiple API endpoints to fetch videos
      const fetchVideos = async () => {
        try {
          // Primary endpoint
          let response = await fetch(`http://localhost:8000/api/listings/${property.id}/`);
          let data = await response.json();
          console.log('API Response:', data);
          
          if (data.videos && data.videos.length > 0) {
            console.log('Videos found:', data.videos);
            setVideos(data.videos);
          } else {
            // Try alternative endpoint
            try {
              response = await fetch(`http://localhost:8000/api/properties/${property.id}/videos/`);
              const videoData = await response.json();
              console.log('Alternative API Response:', videoData);
              setVideos(videoData.results || videoData || []);
            } catch (altErr) {
              console.log('Alternative endpoint failed:', altErr);
              // Fallback to property object
              if (property.videos) {
                console.log('Using property.videos fallback:', property.videos);
                setVideos(property.videos);
              }
            }
          }
          
          // Initialize with first image if available
          if (data.images && data.images.length > 0) {
            const firstImg = data.images[0];
            const imgSrc = typeof firstImg === 'string' ? firstImg : firstImg.url || firstImg.image;
            setSelectedMedia({type: 'image', src: imgSrc, index: 0});
            setCurrentMediaIndex(0);
          }
        } catch (err) {
          console.error('Error fetching property data:', err);
          // Final fallback: check property object
          if (property.videos) {
            console.log('Using final fallback property.videos:', property.videos);
            setVideos(property.videos);
          }
        }
      };
      
      fetchVideos();
    }
  }, [property?.id]);

  // Initialize media display when property changes
  useEffect(() => {
    if (property && !selectedMedia) {
      if (property.images && property.images.length > 0) {
        const firstImg = property.images[0];
        const imgSrc = typeof firstImg === 'string' ? firstImg : firstImg.url || firstImg.image;
        setSelectedMedia({type: 'image', src: imgSrc, index: 0});
        setCurrentMediaIndex(0);
      }
    }
  }, [property, selectedMedia]);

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
      return `₹${price?.toLocaleString()}/month`;
    }
    return `₹${(price / 100000)?.toFixed(1)} Lakhs`;
  };

  const getMapUrl = () => {
    if (property.coordinates) {
      return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${property.coordinates.lat},${property.coordinates.lng}`;
    }
    return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(property.address + ', ' + property.city)}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-4 pt-8">
        <div className="bg-white rounded-2xl max-w-7xl w-full shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gray-50">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{property.title}</h1>
              <div className="flex items-center text-gray-600 mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{property.address}, {property.city}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {onEdit && (
                <button
                  onClick={handleEdit}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              )}
              {onDelete && (
                <button
                  onClick={handleDelete}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Top Section - Media Gallery and Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Media Gallery Carousel */}
              <div className="relative bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                <div className="relative h-80 w-full">
                  {/* Main Media Display - Images Only */}
                  <div className="absolute inset-0 transition-all duration-500 ease-in-out">
                    <img
                      src={selectedMedia?.type === 'image' ? selectedMedia.src : 
                        (property.images && property.images.length > 0 
                          ? (typeof property.images[0] === 'string' ? property.images[0] : property.images[0].url || property.images[0].image)
                          : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800")
                      }
                      alt={property.title}
                      className="w-full h-full object-cover transition-opacity duration-300"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800";
                      }}
                    />
                  </div>
                  
                  {/* Navigation Arrows - Images Only */}
                  {(property.images?.length || 0) > 1 && (
                    <>
                      <button
                        onClick={() => {
                          const totalImages = property.images?.length || 0;
                          const newIndex = currentMediaIndex > 0 ? currentMediaIndex - 1 : totalImages - 1;
                          setCurrentMediaIndex(newIndex);
                          
                          const img = property.images?.[newIndex];
                          const imgSrc = typeof img === 'string' ? img : img?.url || img?.image;
                          setSelectedMedia({type: 'image', src: imgSrc || '', index: newIndex});
                        }}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 z-10 shadow-lg hover:scale-110"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => {
                          const totalImages = property.images?.length || 0;
                          const newIndex = currentMediaIndex < totalImages - 1 ? currentMediaIndex + 1 : 0;
                          setCurrentMediaIndex(newIndex);
                          
                          const img = property.images?.[newIndex];
                          const imgSrc = typeof img === 'string' ? img : img?.url || img?.image;
                          setSelectedMedia({type: 'image', src: imgSrc || '', index: newIndex});
                        }}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 z-10 shadow-lg hover:scale-110"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </>
                  )}
                  

                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                      {property.status === 'active' ? 'Available' : property.status}
                    </span>
                  </div>
                  
                  {/* Media Counter & Dots */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      {currentMediaIndex + 1} / {property.images?.length || 0}
                    </div>
                    
                    {/* Dots Indicator */}
                    <div className="flex gap-1">
                      {Array.from({length: property.images?.length || 0}).map((_, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCurrentMediaIndex(index);
                            const img = property.images?.[index];
                            const imgSrc = typeof img === 'string' ? img : img?.url || img?.image;
                            setSelectedMedia({type: 'image', src: imgSrc || '', index});
                          }}
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            index === currentMediaIndex ? 'bg-white' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="relative">
                <iframe
                  src={getMapUrl()}
                  className="w-full h-80 rounded-xl shadow-lg"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Property Location"
                />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                  <div className="flex items-center text-sm font-medium text-gray-800">
                    <MapPin className="w-4 h-4 mr-1 text-red-500" />
                    View on Google Maps
                  </div>
                </div>
              </div>
            </div>

            {/* Property Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Left Column - Key Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Price and Key Stats */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900">
                        {formatPrice(property.price, property.listingIntent)}
                      </h3>
                      <p className="text-gray-600 mt-1">
                        ₹{property.price && property.area ? Math.round(property.price / property.area).toLocaleString() : 'N/A'}/sq ft
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {property.listingIntent === 'urgent-sale' ? 'Urgent Sale' : 
                         property.listingIntent === 'rent' ? 'For Rent' : 'For Sale'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                      <Bed className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-900">{property.bhk?.replace(' BHK', '') || 'N/A'}</div>
                      <div className="text-xs text-gray-600">Bedrooms</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                      <Bath className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-900">{property.bathrooms || '2'}</div>
                      <div className="text-xs text-gray-600">Bathrooms</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                      <Square className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-900">{property.area || 'N/A'}</div>
                      <div className="text-xs text-gray-600">Sq Ft</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                      <Building2 className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-900 capitalize">{property.type || 'N/A'}</div>
                      <div className="text-xs text-gray-600">Type</div>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8">
                    {["overview", "media", "amenities"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                          activeTab === tab
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {tab === 'media' ? `Media (${(property.images?.length || 0) + videos.length})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Tab Content */}
                <div>
                  {activeTab === "overview" && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Property Description</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {property.description || "This is a beautiful property with modern amenities and excellent location connectivity. Perfect for families looking for comfort and convenience."}
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Property Highlights</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex items-center space-x-2 text-gray-700">
                            <Calendar className="w-4 h-4 text-blue-600" />
                            <span>Listed: {new Date(property.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-700">
                            <Shield className="w-4 h-4 text-green-600" />
                            <span>Verified Property</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "amenities" && property.amenities && property.amenities.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities & Features</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {property.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            <span className="text-gray-700 font-medium">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "media" && (
                    <div className="space-y-8">
                      {/* Images Section */}
                      {property.images && property.images.length > 0 && (
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Photos ({property.images.length})
                          </h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {property.images.map((img, idx) => {
                              const imageUrl = typeof img === 'string' ? img : img.url || img.image;
                              return (
                                <div 
                                  key={`img-${idx}`} 
                                  className="relative group cursor-pointer rounded-lg overflow-hidden bg-gray-100"
                                  onClick={() => {
                                    setSelectedMedia({type: 'image', src: imageUrl, index: idx});
                                    setCurrentMediaIndex(idx);
                                  }}
                                >
                                  <img
                                    src={imageUrl}
                                    alt={`Property ${idx + 1}`}
                                    className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-300"
                                    onError={(e) => {
                                      e.currentTarget.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400";
                                    }}
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      
                      {/* Videos Section */}
                      {videos.length > 0 ? (
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                            <Play className="w-5 h-5 text-red-600" />
                            Property Videos ({videos.length})
                          </h3>
                          <div className="space-y-6">
                            {videos.map((video, idx) => {
                              // Handle different video URL formats
                              let videoSrc = '';
                              if (video.video) {
                                videoSrc = video.video.startsWith('http') ? video.video : `http://localhost:8000${video.video}`;
                              } else if (video.url) {
                                videoSrc = video.url.startsWith('http') ? video.url : `http://localhost:8000${video.url}`;
                              } else if (video.file) {
                                videoSrc = video.file.startsWith('http') ? video.file : `http://localhost:8000${video.file}`;
                              }
                              
                              console.log(`Video ${idx + 1} source:`, videoSrc);
                              
                              return (
                                <div key={`video-${idx}`} className="bg-gray-50 rounded-xl p-6">
                                  <div className="mb-4">
                                    <h4 className="text-lg font-medium text-gray-900 mb-2">
                                      {video.title || video.name || `Property Video ${idx + 1}`}
                                    </h4>
                                    {video.description && (
                                      <p className="text-gray-600 text-sm">{video.description}</p>
                                    )}
                                  </div>
                                  
                                  {videoSrc ? (
                                    <div className="relative bg-black rounded-lg overflow-hidden" style={{aspectRatio: '16/9'}}>
                                      <video 
                                        className="w-full h-full" 
                                        controls
                                        preload="metadata"
                                        poster={video.thumbnail || undefined}
                                        style={{maxHeight: '400px', minHeight: '300px'}}
                                        onError={(e) => {
                                          console.error(`Video ${idx + 1} failed to load:`, videoSrc);
                                          e.currentTarget.style.display = 'none';
                                        }}
                                      >
                                        <source src={videoSrc} type="video/mp4" />
                                        <source src={videoSrc} type="video/webm" />
                                        <source src={videoSrc} type="video/ogg" />
                                        Your browser does not support the video tag.
                                      </video>
                                    </div>
                                  ) : (
                                    <div className="bg-gray-200 rounded-lg p-8 text-center">
                                      <Play className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                      <p className="text-gray-500">Video source not available</p>
                                    </div>
                                  )}
                                  
                                  <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                                    <span>Video {idx + 1} of {videos.length}</span>
                                    {video.duration && <span>Duration: {video.duration}</span>}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="bg-blue-50 rounded-xl p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <Play className="w-6 h-6 text-blue-600" />
                            <h3 className="text-lg font-semibold text-gray-900">Property Videos</h3>
                          </div>
                          <p className="text-gray-600 text-sm mb-4">
                            No videos are currently available for this property. Videos help showcase the property better.
                          </p>
                          <div className="text-xs text-gray-500">
                            Debug info: Property ID: {property.id}, Videos array length: {videos.length}
                          </div>
                        </div>
                      )}
                      
                      {/* No Media Message */}
                      {(!property.images || property.images.length === 0) && videos.length === 0 && (
                        <div className="text-center py-16 bg-gray-50 rounded-xl">
                          <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Media Available</h3>
                          <p className="text-gray-500 max-w-md mx-auto">No photos or videos have been uploaded for this property yet. Contact the seller for more visual information.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column - Contact & Actions */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">Interested in this property?</h3>
                  <p className="text-blue-100 mb-4 text-sm">
                    Contact for more details or schedule a visit.
                  </p>
                  <div className="space-y-3">
                    <button className="w-full bg-white/20 hover:bg-white/30 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call Now
                    </button>
                    <button className="w-full bg-white/20 hover:bg-white/30 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Send Email
                    </button>
                    <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785"/>
                      </svg>
                      WhatsApp
                    </button>
                  </div>
                  
                  {videos.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <button 
                        onClick={() => {
                          setActiveTab('media');
                          if (videos.length > 0) {
                            const videoSrc = `http://localhost:8000${videos[0].video || videos[0].url}`;
                            setSelectedMedia({type: 'video', src: videoSrc, index: 0});
                            setCurrentMediaIndex(property.images?.length || 0);
                          }
                        }}
                        className="w-full bg-red-500 hover:bg-red-600 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <Play className="w-4 h-4" />
                        Watch Video Tour
                      </button>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button
                      onClick={async () => {
                        const shareText = `${property.title} • ${property.address}, ${property.city}`;
                        const shareUrl = window.location.href;
                        try {
                          if (navigator.share) {
                            await navigator.share({ title: property.title, text: shareText, url: shareUrl });
                          } else {
                            await navigator.clipboard.writeText(`${shareText} - ${shareUrl}`);
                            alert('Share link copied to clipboard');
                          }
                        } catch (e) {
                          console.error(e);
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-medium transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                    {onEdit && (
                      <button
                        onClick={handleEdit}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={handleDelete}
                        className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsModal;