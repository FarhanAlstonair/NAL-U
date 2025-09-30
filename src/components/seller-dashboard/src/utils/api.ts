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
    listingIntent: row.listing_type,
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
    
    // Upload images if any
    if (data.images && data.images.length > 0) {
      try {
        await api.uploadImages(result.id, data.images);
      } catch (error) {
        console.error('Image upload failed:', error);
      }
    }
    
    // Upload videos if any
    if (data.videos && data.videos.length > 0) {
      try {
        await api.uploadVideos(result.id, data.videos);
      } catch (error) {
        console.error('Video upload failed:', error);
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
        alert('Document upload failed: ' + error.message);
      }
    } else {
      console.log('No documents to upload');
    }
    
    return result;
  },

  // Upload images for a property
  uploadImages: async (propertyId: string | number, images: File[]): Promise<void> => {
    const formData = new FormData();
    images.forEach((image, index) => {
      formData.append('images', image);
      formData.append('categories', 'interior'); // Default category
    });

    const res = await fetch(`${API_BASE}/listings/${propertyId}/upload_images/`, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) {
      throw new Error('Failed to upload images');
    }
  },

  // Upload videos for a property
  uploadVideos: async (propertyId: string | number, videos: File[]): Promise<void> => {
    const formData = new FormData();
    videos.forEach(video => {
      formData.append('videos', video);
    });

    const res = await fetch(`${API_BASE}/listings/${propertyId}/upload_videos/`, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) {
      throw new Error('Failed to upload videos');
    }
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