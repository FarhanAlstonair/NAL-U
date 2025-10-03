const API_BASE = 'http://localhost:8000/api';

// Types
interface Property {
  id: string;
  title: string;
  type: string;
  bhk?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark: string;
  area: number;
  price: number;
  listingIntent: string;
  status: string;
  amenities: string[];
  customAmenities: string[];
  virtualTour?: string;
  sellerType: string;
  biddingEnabled: boolean;
  coordinates?: { lat: number; lng: number };
  views: number;
  inquiries: number;
  createdAt: string;
  updatedAt: string;
  description: string;
  images: Array<{ url: string; category?: string }>;
  videos: Array<{ url: string; thumbnail_url?: string; title?: string }>;
  imageCategories: { [key: string]: Array<{ url: string }> };
  bathrooms?: number;
  facing?: string;
  furnishing?: string;
  propertyAge?: string;
  possessionStatus?: string;
  nearbyPlaces?: string[];
  propertyHighlights?: string[];
}

interface PropertyFormData {
  title: string;
  description?: string;
  type: string;
  listingIntent: string;
  address: string;
  city: string;
  state?: string;
  pincode: string;
  landmark?: string;
  area: number;
  bhk?: string;
  price: number;
  amenities: string[];
}

// Helper function to map backend data to frontend format
function mapRowToProperty(row: any): Property {
  // Handle images
  let images = [];
  if (row.images && Array.isArray(row.images) && row.images.length > 0) {
    images = row.images.map(img => ({
      url: img.image || img.url || img,
      category: img.category || 'interior'
    }));
  } else if (row.primary_image && row.primary_image.url) {
    images = [row.primary_image.url];
  } else {
    // Default image for properties without uploaded images
    images = ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'];
  }
  
  // Handle videos
  let videos = [];
  if (row.videos && Array.isArray(row.videos) && row.videos.length > 0) {
    videos = row.videos.map(video => ({
      url: video.url || video.video || video,
      thumbnail_url: video.thumbnail_url,
      title: video.title
    }));
  }

  return {
    id: String(row.id),
    title: row.title,
    type: row.property_type,
    bhk: row.bedrooms ? `${row.bedrooms}BHK` : undefined,
    address: row.address,
    city: row.city,
    state: row.state || 'Karnataka',
    pincode: row.pincode,
    landmark: row.landmark || row.locality || '',
    area: Number(row.built_up_area || row.carpet_area || row.super_area || 0),
    price: Number(row.sale_price || row.monthly_rent || 0),
    listingIntent: row.listing_type, // This maps database 'listing_type' to frontend 'listingIntent'
    // Debug: Log the mapping
    ...(console.log('API Debug - Database listing_type:', row.listing_type, 'Mapped to listingIntent:', row.listing_type) || {}),
    status: row.status || 'active',
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    customAmenities: [],
    virtualTour: row.virtual_tour_url,
    sellerType: 'owner',
    biddingEnabled: Boolean(row.bidding_enabled),
    coordinates: (row.latitude && row.longitude) ? {
      lat: parseFloat(row.latitude),
      lng: parseFloat(row.longitude)
    } : undefined,
    views: Number(row.views || 0),
    inquiries: Number(row.inquiries || 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at || row.created_at,
    description: row.description || '',
    images: images,
    videos: videos,
    imageCategories: {},
    // Additional fields for property details
    bathrooms: row.bathrooms,
    facing: row.facing,
    furnishing: row.furnishing,
    propertyAge: row.property_age,
    possessionStatus: row.possession_status,
    nearbyPlaces: Array.isArray(row.nearby_places) ? row.nearby_places : [],
    propertyHighlights: Array.isArray(row.property_highlights) ? row.property_highlights : [],
  };
}

// Safe API call wrapper
const safeApiCall = async <T>(apiCall: () => Promise<T>): Promise<T> => {
  try {
    return await apiCall();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const api = {
  // Create property with files
  createProperty: async (data: any): Promise<{ id: number }> => {
    // Validate required fields
    if (!data.title) throw new Error('Title is required');
    if (!data.address) throw new Error('Address is required');
    if (!data.city) throw new Error('City is required');
    if (!data.pincode) throw new Error('Pincode is required');
    
    const payload = {
      title: data.title,
      description: data.description || '',
      property_type: data.propertyType || data.type || 'apartment',
      listing_type: data.listingType || data.listingIntent || 'sell',
      address: data.address,
      city: data.city,
      state: data.state || 'Karnataka',
      pincode: String(data.pincode),
      locality: data.locality || data.landmark || '',
      landmark: data.landmark || '',
      built_up_area: data.builtUpArea || data.area || null,
      carpet_area: data.carpetArea || null,
      bedrooms: data.bedrooms || (data.bhk ? parseInt(data.bhk.replace('BHK', '')) : null),
      bathrooms: data.bathrooms || null,
      facing: data.facing || '',
      furnishing: data.furnishing || '',
      property_age: data.propertyAge || '',
      possession_status: data.possessionStatus || '',
      sale_price: (data.listingIntent === 'rent' || data.listingType === 'rent') ? null : (data.salePrice || data.price || null),
      monthly_rent: (data.listingIntent === 'rent' || data.listingType === 'rent') ? (data.monthlyRent || data.price || null) : null,
      security_deposit: data.securityDeposit || null,
      amenities: Array.isArray(data.amenities) ? data.amenities : [],
      nearby_places: Array.isArray(data.nearbyPlaces) ? data.nearbyPlaces : [],
      latitude: data.latitude ? parseFloat(data.latitude) : null,
      longitude: data.longitude ? parseFloat(data.longitude) : null,
      virtual_tour_url: data.virtualTourUrl || data.virtualTour || '',
      // Bidding fields - include for both bidding and urgent-sale
      bidding_enabled: Boolean(data.listingType === 'bidding' || data.listingType === 'urgent-sale' || data.biddingEnabled),
      starting_bid_amount: data.startingBiddingPrice ? parseFloat(data.startingBiddingPrice) : 
                          (data.listingType === 'urgent-sale' && data.urgentSale?.urgentPrice ? parseFloat(data.urgentSale.urgentPrice) : null),
      bid_increment_amount: data.minimumIncrement ? parseFloat(data.minimumIncrement) : 
                           (data.listingType === 'urgent-sale' ? 10000 : null), // Default increment for urgent sale
      reserve_price: data.reservePrice ? parseFloat(data.reservePrice) : 
                    (data.listingType === 'urgent-sale' && data.urgentSale?.urgentPrice ? parseFloat(data.urgentSale.urgentPrice) : null),
      bidder_registration_fee: data.bidderRegistrationFee ? parseFloat(data.bidderRegistrationFee) : null,
      auction_eligibility: data.auctionEligibility || (data.listingType === 'urgent-sale' ? 'open-to-all' : ''),
      auction_start_date: data.auctionStartDate || (data.urgentSale?.startDate || null),
      auction_start_time: data.auctionStartTime || (data.urgentSale?.startTime || null),
      auction_end_date: data.auctionEndDate || (data.urgentSale?.endDate || null),
      auction_end_time: data.auctionEndTime || (data.urgentSale?.endTime || null),
      auction_timezone: data.timezone || 'Asia/Kolkata',
      

      status: 'active'
    };
    
    console.log('Sending payload:', payload);

    const res = await fetch(`${API_BASE}/listings/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error('API Error Response:', errorText);
      console.error('Status:', res.status, res.statusText);
      
      let error;
      try {
        error = JSON.parse(errorText);
      } catch {
        error = { detail: errorText || 'Failed to create property' };
      }
      
      throw new Error(error.detail || error.message || `HTTP ${res.status}: ${res.statusText}`);
    }
    
    const result = await res.json();
    console.log('Property created with ID:', result.id);
    console.log('Form data received:', data);
    
    // Upload all media files using combined endpoint - Industry Best Practice
    const hasMedia = (data.images && data.images.length > 0) || 
                    (data.videos && data.videos.length > 0) || 
                    data.housePlan || data.threeDPlan || data.threeSixtyView;
    
    if (hasMedia) {
      try {
        await api.uploadMedia(
          result.id, 
          data.images || [], 
          data.videos || [],
          data.housePlan,
          data.threeDPlan, 
          data.threeSixtyView
        );
        console.log('All media files uploaded successfully');
      } catch (error) {
        console.error('Media upload error:', error);
        console.warn('Property created but media files failed to upload:', error.message);
      }
    }
    
    // Upload documents if any
    console.log('Checking for documents to upload...');
    console.log('data.requiredDocs:', data.requiredDocs);
    if (data.requiredDocs && data.requiredDocs.length > 0) {
      try {
        console.log('Uploading documents for property ID:', result.id);
        console.log('Documents to upload:', data.requiredDocs);
        await api.uploadDocuments(result.id, data.requiredDocs);
        console.log('Documents uploaded successfully');
        
        // Verify documents were uploaded
        const uploadedDocs = await api.fetchDocuments(result.id);
        console.log('Verified uploaded documents:', uploadedDocs);
      } catch (error) {
        console.error('Document upload failed:', error);
        throw new Error('Document upload failed: ' + (error as Error).message);
      }
    } else {
      console.log('No documents to upload');
    }
    
    // Map urgent-sale to bidding functionality
    if (data.listingIntent === 'urgent-sale' && data.urgentSale) {
      console.log('Urgent sale mapped to bidding functionality - no separate table needed');
    }
    
    return result;
  },

  // Fetch urgent sale data for a property (now mapped to bidding)
  fetchUrgentSale: async (propertyId: string | number): Promise<any | null> => {
    const res = await fetch(`${API_BASE}/urgent-sales/?listing_id=${propertyId}`);
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error('Failed to fetch urgent sale data');
    }
    
    const data = await res.json();
    const results = Array.isArray(data) ? data : (data.results || []);
    return results.length > 0 ? results[0] : null;
  },

  // Update urgent sale data
  updateUrgentSale: async (propertyId: string | number, urgentSaleData: any): Promise<void> => {
    // First try to get existing urgent sale record
    const existing = await api.fetchUrgentSale(propertyId);
    
    const payload = {
      listing_id: propertyId,
      sale_start_date: urgentSaleData.startDate,
      sale_start_time: urgentSaleData.startTime,
      sale_end_date: urgentSaleData.endDate,
      sale_end_time: urgentSaleData.endTime,
      market_value_price: urgentSaleData.marketPrice ? parseFloat(urgentSaleData.marketPrice) : null,
      urgent_sale_price: urgentSaleData.urgentPrice ? parseFloat(urgentSaleData.urgentPrice) : null,
      is_active: true
    };

    if (existing) {
      // Update existing record
      const res = await fetch(`${API_BASE}/urgent-sales/${existing.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Failed to update urgent sale data');
      }
    } else {
      // Create new record
      await api.createUrgentSale(propertyId, urgentSaleData);
    }
  },

  // Delete urgent sale data
  deleteUrgentSale: async (propertyId: string | number): Promise<void> => {
    const existing = await api.fetchUrgentSale(propertyId);
    
    if (existing) {
      const res = await fetch(`${API_BASE}/urgent-sales/${existing.id}/`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error('Failed to delete urgent sale data');
      }
    }
  },

  // Upload all media types for a property - Industry Best Practice
  uploadMedia: async (
    propertyId: string | number, 
    images: File[] = [], 
    videos: File[] = [],
    housePlan?: File | null,
    threeDPlan?: File | null, 
    threeSixtyView?: File | null
  ): Promise<void> => {
    const hasFiles = images.length > 0 || videos.length > 0 || housePlan || threeDPlan || threeSixtyView;
    
    if (!hasFiles) {
      console.log('No media files to upload');
      return;
    }

    console.log(`Uploading media for property ${propertyId}: ${images.length} images, ${videos.length} videos, ${housePlan ? '1 floor plan' : '0 floor plans'}, ${threeDPlan ? '1 3D plan' : '0 3D plans'}, ${threeSixtyView ? '1 360° view' : '0 360° views'}`);
    
    const formData = new FormData();
    
    // Add images with validation
    images.forEach((image) => {
      if (!image.type.startsWith('image/')) {
        throw new Error(`File ${image.name} is not a valid image`);
      }
      if (image.size > 10 * 1024 * 1024) { // 10MB limit
        throw new Error(`Image ${image.name} is too large (max 10MB)`);
      }
      formData.append('images', image);
    });
    
    // Add videos with validation
    videos.forEach((video) => {
      if (!video.type.startsWith('video/')) {
        throw new Error(`File ${video.name} is not a valid video`);
      }
      if (video.size > 100 * 1024 * 1024) { // 100MB limit
        throw new Error(`Video ${video.name} is too large (max 100MB)`);
      }
      formData.append('videos', video);
    });
    
    // Add floor plan with validation
    if (housePlan) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(housePlan.type)) {
        throw new Error(`Floor plan ${housePlan.name} must be PDF, JPG, or PNG`);
      }
      if (housePlan.size > 10 * 1024 * 1024) { // 10MB limit
        throw new Error(`Floor plan ${housePlan.name} is too large (max 10MB)`);
      }
      formData.append('floor_plan', housePlan);
    }
    
    // Add 3D plan with validation
    if (threeDPlan) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/dwg', 'application/octet-stream'];
      if (!validTypes.includes(threeDPlan.type)) {
        throw new Error(`3D plan ${threeDPlan.name} must be PDF, JPG, PNG, or DWG`);
      }
      if (threeDPlan.size > 15 * 1024 * 1024) { // 15MB limit
        throw new Error(`3D plan ${threeDPlan.name} is too large (max 15MB)`);
      }
      formData.append('three_d_plan', threeDPlan);
    }
    
    // Add 360° view with validation
    if (threeSixtyView) {
      const validTypes = threeSixtyView.type.startsWith('image/') || threeSixtyView.type.startsWith('video/');
      if (!validTypes) {
        throw new Error(`360° view ${threeSixtyView.name} must be an image or video`);
      }
      if (threeSixtyView.size > 25 * 1024 * 1024) { // 25MB limit
        throw new Error(`360° view ${threeSixtyView.name} is too large (max 25MB)`);
      }
      formData.append('three_sixty_view', threeSixtyView);
    }

    const res = await fetch(`${API_BASE}/listings/${propertyId}/upload_media/`, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json',
      }
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Media upload error:', errorText);
      throw new Error(`Failed to upload media: ${errorText}`);
    }
    
    const result = await res.json();
    console.log('Media uploaded successfully:', result);
  },

  // Legacy methods for backward compatibility
  uploadImages: async (propertyId: string | number, images: File[]): Promise<void> => {
    return api.uploadMedia(propertyId, images, []);
  },

  uploadVideos: async (propertyId: string | number, videos: File[]): Promise<void> => {
    return api.uploadMedia(propertyId, [], videos);
  },

  // Upload documents for a property
  uploadDocuments: async (propertyId: string | number, documents: { file: File; type: string }[]): Promise<void> => {
    console.log('API: Uploading documents for property ID:', propertyId);
    console.log('API: Documents to upload:', documents.length);
    
    const formData = new FormData();
    
    documents.forEach((doc, index) => {
      console.log(`API: Processing document ${index + 1}:`, doc.file.name, 'Type:', doc.type);
      formData.append('documents', doc.file);
      
      // Map frontend document types to backend types
      let documentType = 'other';
      switch (doc.type) {
        case 'Property Ownership Documents':
          documentType = 'property_ownership';
          break;
        case 'Building Approvals':
          documentType = 'building_approvals';
          break;
        case 'Property Tax Receipts':
          documentType = 'tax_receipts';
          break;
        case 'NOC Certificates':
          documentType = 'noc_certificates';
          break;
        case 'Floor Plans':
          documentType = 'floor_plans';
          break;
        default:
          documentType = 'other';
      }
      
      console.log(`API: Mapped document type: ${doc.type} -> ${documentType}`);
      formData.append('document_types', documentType);
      
      // For 'Other' type, include custom name
      if (doc.type === 'Other') {
        formData.append('custom_names', doc.file.name.split('.')[0]);
      } else {
        formData.append('custom_names', '');
      }
    });

    console.log('API: Sending document upload request to:', `${API_BASE}/listings/${propertyId}/upload_documents/`);
    
    const res = await fetch(`${API_BASE}/listings/${propertyId}/upload_documents/`, {
      method: 'POST',
      body: formData
    });

    console.log('API: Document upload response status:', res.status);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error('Document upload error:', errorText);
      throw new Error('Failed to upload documents');
    }
    
    const result = await res.json();
    console.log('API: Document upload successful:', result);
  },

  // Fetch documents for a specific property
  fetchDocuments: async (propertyId: string | number): Promise<any[]> => {
    console.log('API: Fetching documents for property ID:', propertyId);
    const res = await fetch(`${API_BASE}/documents/?listing=${propertyId}`);
    if (!res.ok) throw new Error('Failed to fetch documents');
    const data = await res.json();
    console.log('API: Fetched documents:', data);
    return Array.isArray(data) ? data : [];
  },

  // Fetch properties from Django backend
  fetchProperties: async (): Promise<Property[]> => {
    const res = await fetch(`${API_BASE}/listings/`, { 
      method: 'GET'
    });
    if (!res.ok) throw new Error(`Failed to load properties: ${res.status}`);
    const payload = await res.json();
    const rows = Array.isArray(payload) ? payload : (payload.results ?? []);
    return rows.map(mapRowToProperty);
  },

  // Get single property
  fetchPropertyById: async (id: string | number): Promise<Property | null> => {
    const res = await fetch(`${API_BASE}/listings/${id}/`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('Failed to load property');

    const payload = await res.json();
    return mapRowToProperty(payload);
  },

  // Update property
  updateProperty: async (id: string, data: Partial<PropertyFormData>): Promise<void> => {
    const payload = {
      title: data.title,
      description: data.description || '',
      property_type: data.type,
      listing_type: data.listingIntent,
      address: data.address,
      city: data.city,
      state: data.state || 'Karnataka',
      pincode: data.pincode,
      locality: data.landmark || '',
      landmark: data.landmark || '',
      built_up_area: data.area,
      bedrooms: data.bhk ? parseInt(data.bhk.replace('BHK', '')) : null,
      sale_price: data.listingIntent === 'rent' ? null : data.price,
      monthly_rent: data.listingIntent === 'rent' ? data.price : null,
      amenities: data.amenities
    };

    const res = await fetch(`${API_BASE}/listings/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error('Failed to update property');
    }
  },

  // Delete property
  deleteProperty: async (id: string): Promise<void> => {
    console.log('API: Deleting property with ID:', id);
    
    // First delete associated urgent sale data if exists
    try {
      await api.deleteUrgentSale(id);
      console.log('Associated urgent sale data deleted');
    } catch (error) {
      console.log('No urgent sale data to delete or deletion failed:', error.message);
    }
    
    const res = await fetch(`${API_BASE}/listings/${id}/`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
      }
    });

    console.log('Delete response status:', res.status);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error('Delete API Error Response:', errorText);
      console.error('Status:', res.status, res.statusText);
      
      let error;
      try {
        error = JSON.parse(errorText);
      } catch {
        error = { detail: errorText || 'Failed to delete property' };
      }
      
      throw new Error(error.detail || error.message || `HTTP ${res.status}: ${res.statusText}`);
    }
    
    console.log('Property deleted successfully from backend');
  }
};