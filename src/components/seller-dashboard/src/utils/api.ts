// src/utils/api.ts
import { Property, PropertyFormData } from '../types';


const API_BASE = ((import.meta as any).env?.VITE_API_BASE)
  || ((window as any).__API_BASE)
  || 'http://localhost:8000/api';

// 🧠 mapper: Django Listing model -> frontend Property
function mapRowToProperty(row: any): Property {
  // Handle images - prioritize uploaded images, fallback to primary_image, then default
  let images = [];
  if (row.images && Array.isArray(row.images) && row.images.length > 0) {
    images = row.images.map(img => img.url || img.image || img);
  } else if (row.primary_image_url) {
    images = [row.primary_image_url];
  } else if (row.primary_image) {
    images = [row.primary_image];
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

export const api = {
  // Create property with files
  createProperty: async (data: any): Promise<{ id: number }> => {
    const payload = {
      title: data.title || 'Untitled Property',
      description: data.description || '',
      property_type: data.propertyType || 'apartment',
      listing_type: data.listingType || 'sell',
      address: data.address || 'Address not provided',
      city: data.city || 'Bangalore',
      state: data.state || 'Karnataka',
      pincode: data.pincode || '560001',
      locality: data.locality || '',
      landmark: data.landmark || '',
      built_up_area: data.builtUpArea || null,
      carpet_area: data.carpetArea || null,
      bedrooms: data.bedrooms || null,
      bathrooms: data.bathrooms || null,
      facing: data.facing || '',
      furnishing: data.furnishing || '',
      property_age: data.propertyAge || '',
      possession_status: data.possessionStatus || '',
      sale_price: data.salePrice || null,
      monthly_rent: data.monthlyRent || null,
      security_deposit: data.securityDeposit || null,
      amenities: data.amenities || [],
      nearby_places: data.nearbyPlaces || [],
      latitude: data.latitude || null,
      longitude: data.longitude || null,
      virtual_tour_url: data.virtualTourUrl || '',
      status: 'active'
    };

    const res = await fetch(`${API_BASE}/listings/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      amenities: data.amenities || [],
    };

    const res = await fetch(`${API_BASE}/listings/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: 'Failed to update property' }));
      throw new Error(error.detail || 'Failed to update property');
    }
  },

  // Delete property
  deleteProperty: async (id: string): Promise<void> => {
    try {
      const res = await fetch(`http://localhost:8000/api/listings/${id}/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({ detail: 'Failed to delete property' }));
        throw new Error(error.detail || 'Failed to delete property');
      }
    } catch (error: any) {
      throw new Error(error.message || 'Network error while deleting property');
    }
  },
};