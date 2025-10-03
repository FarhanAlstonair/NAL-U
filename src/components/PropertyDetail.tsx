import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useToast } from "../hooks/useToast";

interface Property {
  id: number;
  // Personal Details
  owner_name: string;
  company_name?: string;
  mobile: string;
  email: string;
  
  // Property Info
  title: string;
  description?: string;
  category?: string;
  price?: number;
  specifications?: string[];
  
  // Listing & Property Type
  listing_type: 'sell' | 'rent' | 'urgent-sale' | 'bidding';
  property_type: 'apartment' | 'villa' | 'house' | 'commercial' | 'pg-coliving';
  
  // Property Details
  built_up_area?: number;
  carpet_area?: number;
  plot_area?: number;
  super_area?: number;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  floor_number?: string;
  total_floors?: string;
  facing: string;
  furnishing: string;
  property_age: string;
  lease_terms?: string;
  common_facilities?: string[];
  
  // Pricing
  sale_price?: string;
  price_per_sqft?: number;
  monthly_rent?: string;
  security_deposit?: string;
  price_negotiable: boolean;
  loan_availability: boolean;
  possession_status: string;
  
  // Bidding specific
  starting_bidding_price?: number;
  minimum_increment?: number;
  reserve_price?: number;
  auction_start_date?: string;
  auction_start_time?: string;
  auction_end_date?: string;
  auction_end_time?: string;
  timezone?: string;
  urgent_sale_start_date?: string;
  urgent_sale_start_time?: string;
  urgent_sale_end_date?: string;
  urgent_sale_end_time?: string;
  actual_price?: number;
  deposit_requirement?: number;
  bidder_registration_fee?: number;
  auction_eligibility?: string;
  
  // Location
  city: string;
  locality: string;
  address: string;
  landmark?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  nearby_places?: string[];
  
  // Features
  amenities: string[];
  features: string[];
  highlights: string[];
  
  // Media
  images: string[];
  videos?: string[];
  house_plan?: string;
  three_d_plan?: string;
  three_sixty_view?: string;
  virtual_tours?: string[];
  
  // Documents
  documents?: {
    name: string;
    file_url: string;
    file_size?: string;
    file_type?: string;
    document_type?: string;
  }[];
  
  // Contact & Verification
  contact_type: 'owner' | 'agent';
  kyc_verified: boolean;
  phone_verified: boolean;
  email_verified: boolean;
  
  // System fields
  photo: string;
  state: string;
  created_at: string;
}

export function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: "I'm interested in this property..."
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        console.log('Fetching property with ID:', id);
        const response = await fetch(`http://localhost:8000/api/listings/${id}/`);
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);
        
        if (response.ok) {
          const data = await response.json();
          console.log('Property data received:', data);
          setProperty(data);
        } else {
          console.error('API response not ok:', response.status, response.statusText);
          const errorText = await response.text();
          console.error('Error response:', errorText);
          setProperty(null);
        }
      } catch (error) {
        console.error('Error fetching property:', error);
        setProperty(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const formatPrice = (price: string) => {
    const numPrice = parseFloat(price);
    if (numPrice >= 10000000) return `₹${(numPrice / 10000000).toFixed(1)} Cr`;
    if (numPrice >= 100000) return `₹${Math.round(numPrice / 100000)} L`;
    if (numPrice >= 1000) return `₹${Math.round(numPrice / 1000)}K`;
    return `₹${numPrice.toLocaleString()}`;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleContactSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/contact-inquiry/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          property: property?.id,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });
      
      if (response.ok) {
        toast.success('Contact inquiry submitted successfully!');
        setFormData({ name: '', email: '', phone: '', message: "I'm interested in this property..." });
      } else {
        toast.error('Failed to submit inquiry. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting contact inquiry:', error);
      toast.error('Error submitting inquiry. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <p className="text-gray-500">Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
        <p className="text-gray-600 mb-4">Property ID: {id}</p>
        <p className="text-gray-600 mb-4">Unable to load property details. This could be due to:</p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Property doesn't exist</li>
          <li>Network connection issue</li>
          <li>Server error</li>
        </ul>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mr-4"
        >
          Go Back
        </button>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Retry
        </button>
      </div>
    );
  }

  const allImages = (() => {
    const images = [];
    if (property?.photo) {
      const photoUrl = property.photo.startsWith('http') ? property.photo : `http://localhost:8000${property.photo}`;
      images.push(photoUrl);
    }
    if (property?.images && property.images.length > 0) {
      property.images.forEach(img => {
        const imgUrl = img.startsWith('http') ? img : `http://localhost:8000${img}`;
        images.push(imgUrl);
      });
    }
    return images.length > 0 ? images : ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop"];
  })();

  const allVideos = (() => {
    const videos = [];
    if (property?.videos && property.videos.length > 0) {
      property.videos.forEach(video => {
        const videoUrl = video.startsWith('http') ? video : `http://localhost:8000${video}`;
        videos.push(videoUrl);
      });
    }
    return videos;
  })();

  return (
    <div className="bg-white min-h-screen">
      {/* Media Gallery */}
      <div className="relative h-96 bg-gray-200">
        {showVideoPlayer && allVideos.length > 0 ? (
          <video 
            src={allVideos[currentVideoIndex]} 
            controls
            className="w-full h-full object-cover"
            onError={(e) => {
              console.error('Video failed to load:', allVideos[currentVideoIndex]);
            }}
          />
        ) : (
          <img 
            src={allImages[currentImageIndex]} 
            alt={property?.title} 
            className="w-full h-full object-cover" 
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop";
            }}
          />
        )}
        
        {/* Media Type Toggle */}
        <div className="absolute top-4 left-4 flex space-x-2">
          <button 
            onClick={() => setShowVideoPlayer(false)}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              !showVideoPlayer ? 'bg-white text-gray-900' : 'bg-white/60 text-white'
            }`}
          >
            Photos ({allImages.length})
          </button>
          {allVideos.length > 0 && (
            <button 
              onClick={() => setShowVideoPlayer(true)}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                showVideoPlayer ? 'bg-white text-gray-900' : 'bg-white/60 text-white'
              }`}
            >
              Videos ({allVideos.length})
            </button>
          )}
        </div>
        
        {/* Navigation Arrows */}
        {showVideoPlayer && allVideos.length > 1 ? (
          <>
            <button 
              onClick={() => setCurrentVideoIndex(prev => prev > 0 ? prev - 1 : allVideos.length - 1)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => setCurrentVideoIndex(prev => prev < allVideos.length - 1 ? prev + 1 : 0)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        ) : !showVideoPlayer && allImages.length > 1 ? (
          <>
            <button 
              onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : allImages.length - 1)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => setCurrentImageIndex(prev => prev < allImages.length - 1 ? prev + 1 : 0)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      {/* Thumbnail Gallery */}
      <div className="px-4 py-2 bg-white border-b">
        <div className="flex space-x-2 overflow-x-auto">
          {!showVideoPlayer ? (
            allImages.map((image, index) => (
              <img
                key={`img-${index}`}
                src={image}
                alt={`${property?.title} ${index + 1}`}
                className={`w-20 h-16 object-cover rounded cursor-pointer border-2 ${
                  index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                }`}
                onClick={() => setCurrentImageIndex(index)}
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop";
                }}
              />
            ))
          ) : (
            allVideos.map((video, index) => (
              <div
                key={`vid-${index}`}
                className={`relative w-20 h-16 bg-gray-800 rounded cursor-pointer border-2 ${
                  index === currentVideoIndex ? 'border-blue-500' : 'border-gray-200'
                }`}
                onClick={() => setCurrentVideoIndex(index)}
              >
                <video
                  src={video}
                  className="w-full h-full object-cover rounded"
                  muted
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Debug Info - Remove in production */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-4 p-2 bg-yellow-100 text-xs">
            <p>Images: {property?.images?.length || 0} | Photo: {property?.photo ? 'Yes' : 'No'} | Documents: {property?.documents?.length || 0}</p>
          </div>
        )}
        {/* Two Column Layout: 70% Left, 30% Right */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column (70%) */}
          <div className="lg:w-[70%]">
            {/* Property Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{property?.title}</h1>
              <p className="text-gray-600 mb-4">{property?.locality}, {property?.city}, {property?.state}</p>
              <span className="text-3xl font-bold text-blue-600">{formatPrice(property?.sale_price || '0')}</span>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                {['overview', 'media', 'amenities', 'location', 'documents'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                      activeTab === tab
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab === 'media' ? `Media (${allImages.length + allVideos.length})` : tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{property?.bedrooms || 'N/A'}</div>
                    <div className="text-sm text-gray-600">BHK</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{property?.bathrooms || 'N/A'}</div>
                    <div className="text-sm text-gray-600">Bathrooms</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{property?.built_up_area || property?.carpet_area || 'N/A'}</div>
                    <div className="text-sm text-gray-600">sq.ft</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 capitalize">{property?.property_type || 'Property'}</div>
                    <div className="text-sm text-gray-600">Type</div>
                  </div>
                </div>
                <div className="flex space-x-4 mb-6">
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Contact Agent</span>
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                    </svg>
                    <span>Schedule a Tour</span>
                  </button>
                </div>
                {property?.description && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed mb-6">{property.description}</p>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Property Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {property?.facing && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Facing: {property.facing}</span>
                      </div>
                    )}
                    {property?.furnishing && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Furnishing: {property.furnishing}</span>
                      </div>
                    )}
                    {property?.property_age && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Property Age: {property.property_age}</span>
                      </div>
                    )}
                    {property?.carpet_area && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Carpet Area: {property.carpet_area} sq.ft</span>
                      </div>
                    )}
                    {property?.plot_area && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Plot Area: {property.plot_area} sq.ft</span>
                      </div>
                    )}
                    {property?.floor_number && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Floor: {property.floor_number}</span>
                      </div>
                    )}
                    {property?.total_floors && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Total Floors: {property.total_floors}</span>
                      </div>
                    )}
                    {property?.balconies && (
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span>Balconies: {property.balconies}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Property Highlights */}
                {property?.highlights && property.highlights.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Property Highlights</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.highlights.map((highlight, index) => (
                        <span key={index} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Additional Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3">Additional Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <p><strong>Listing Type:</strong> <span className="capitalize">{property?.listing_type}</span></p>
                    <p><strong>Possession Status:</strong> <span className="capitalize">{property?.possession_status || 'Ready to move'}</span></p>
                    {property?.monthly_rent && (
                      <p><strong>Monthly Rent:</strong> ₹{parseFloat(property.monthly_rent).toLocaleString()}</p>
                    )}
                    {property?.security_deposit && (
                      <p><strong>Security Deposit:</strong> ₹{parseFloat(property.security_deposit).toLocaleString()}</p>
                    )}
                    {property?.price_negotiable !== undefined && (
                      <p><strong>Price Negotiable:</strong> {property.price_negotiable ? 'Yes' : 'No'}</p>
                    )}
                    {property?.loan_availability !== undefined && (
                      <p><strong>Loan Available:</strong> {property.loan_availability ? 'Yes' : 'No'}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'media' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Property Media</h2>
                
                {/* Images Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Images ({allImages.length})</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {allImages.map((image, index) => (
                      <div key={`gallery-img-${index}`} className="relative group">
                        <img
                          src={image}
                          alt={`${property?.title} ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg cursor-pointer transition-transform group-hover:scale-105"
                          onClick={() => {
                            setCurrentImageIndex(index);
                            setShowVideoPlayer(false);
                          }}
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop";
                          }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity rounded-lg" />
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Videos Section */}
                {allVideos.length > 0 ? (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">Videos ({allVideos.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {allVideos.map((video, index) => (
                        <div key={`gallery-vid-${index}`} className="relative group">
                          <video
                            src={video}
                            className="w-full h-48 object-cover rounded-lg cursor-pointer"
                            muted
                            onClick={() => {
                              setCurrentVideoIndex(index);
                              setShowVideoPlayer(true);
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-opacity rounded-lg">
                            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">Videos</h3>
                    <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <p className="text-gray-500">No videos available for this property</p>
                    </div>
                  </div>
                )}
                
                {/* Virtual Tours & 3D Plans */}
                {(property?.three_d_plan || property?.three_sixty_view || property?.virtual_tours) && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Virtual Experience</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {property?.three_d_plan && (
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg border border-blue-200">
                          <h4 className="font-semibold text-blue-900 mb-2">3D Floor Plan</h4>
                          <p className="text-blue-700 text-sm mb-4">Explore the property layout in 3D</p>
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                            View 3D Plan
                          </button>
                        </div>
                      )}
                      {property?.three_sixty_view && (
                        <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-lg border border-purple-200">
                          <h4 className="font-semibold text-purple-900 mb-2">360° View</h4>
                          <p className="text-purple-700 text-sm mb-4">Immersive 360-degree experience</p>
                          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700">
                            Start 360° Tour
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'amenities' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {property?.amenities?.length > 0 ? property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  )) : (
                    <>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>24/7 Security</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Swimming Pool</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Gym</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Clubhouse</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Indoor Games</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Jogging Track</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Covered Parking</span>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Children's Play Area</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'location' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Location</h2>
                <div className="mb-4">
                  <p className="text-gray-700 mb-2">
                    <strong>Address:</strong> {property?.address || 'Address not available'}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Locality:</strong> {property?.locality}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>City:</strong> {property?.city}, {property?.state}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Pincode:</strong> {property?.pincode}
                  </p>
                  {property?.landmark && (
                    <p className="text-gray-700 mb-2">
                      <strong>Landmark:</strong> {property.landmark}
                    </p>
                  )}
                  {(property?.latitude && property?.longitude) && (
                    <p className="text-gray-700 mb-4">
                      <strong>Coordinates:</strong> {property.latitude}, {property.longitude}
                    </p>
                  )}
                </div>
                
                {/* Nearby Places */}
                {property?.nearby_places && property.nearby_places.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-3">Nearby Places</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.nearby_places.map((place, index) => (
                        <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                          {place}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Map integration coming soon</p>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Property Documents</h2>
                {property?.documents && property.documents.length > 0 ? (
                  <>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center space-x-2">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-medium text-green-800">All documents verified by NAL India</span>
                      </div>
                      <p className="text-green-700 text-sm mt-2">Our legal experts have verified all property documents for authenticity and compliance with regulations.</p>
                    </div>
                    <div className="space-y-4">
                      {property.documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium">{doc.name}</div>
                            <div className="text-sm text-gray-500">
                              {doc.file_type || 'PDF'}{doc.file_size ? `, ${doc.file_size}` : ''}
                            </div>
                          </div>
                          <a 
                            href={doc.file_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </a>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center space-x-2">
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        <span className="font-medium text-yellow-800">Documents pending upload</span>
                      </div>
                      <p className="text-yellow-700 text-sm mt-2">Property owner needs to upload required documents for verification.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                        <div>
                          <div className="font-medium text-gray-600">Property Registration</div>
                          <div className="text-sm text-gray-500">Required document</div>
                        </div>
                        <span className="text-gray-400">Pending</span>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                        <div>
                          <div className="font-medium text-gray-600">NOC Certificate</div>
                          <div className="text-sm text-gray-500">Required document</div>
                        </div>
                        <span className="text-gray-400">Pending</span>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                        <div>
                          <div className="font-medium text-gray-600">Tax Receipt</div>
                          <div className="text-sm text-gray-500">Required document</div>
                        </div>
                        <span className="text-gray-400">Pending</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column (30%) - Inquiry Form */}
          <div className="lg:w-[30%]">
            <div className="lg:sticky lg:top-6">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-6">Interested in this property?</h3>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="example@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors mb-3"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={handleContactSubmit}
                    className="w-full bg-[#0056D2] text-white py-3 px-6 rounded-xl font-medium hover:bg-[#0056D2]/90 transition-colors"
                  >
                    Contact Us
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}