import { ListingFormData } from '../types/listing';

interface SellProperty {
  id: number;
  title: string;
  locality: string;
  city: string;
  sale_price: number;
  bedrooms?: number;
  bathrooms?: number;
  built_up_area?: number;
  photo?: string;
  property_type: string;
}

// Mock API functions
export const api = {
  // Save draft to localStorage
  saveDraft: (data: Partial<ListingFormData>) => {
    localStorage.setItem('listing-draft', JSON.stringify(data));
  },

  // Load draft from localStorage
  loadDraft: (): Partial<ListingFormData> | null => {
    const draft = localStorage.getItem('listing-draft');
    return draft ? JSON.parse(draft) : null;
  },

  // Clear draft
  clearDraft: () => {
    localStorage.removeItem('listing-draft');
  },

  // Submit listing - FIXED VERSION
  submitListing: async (data: ListingFormData): Promise<{ success: boolean; id?: string; error?: string }> => {
    try {
      // Create FormData for file upload
      const formData = new FormData();
      
      // Add basic fields - ensure all required fields are present
      formData.append('title', data.title || 'Untitled Property');
      formData.append('description', data.description || '');
      formData.append('listing_type', data.listingType || 'sell');
      formData.append('property_type', data.propertyType || 'apartment');
      formData.append('address', data.address || '');
      formData.append('city', data.city || '');
      formData.append('locality', data.locality || '');
      formData.append('pincode', data.pincode || '');
      formData.append('state', 'Karnataka'); // Default state
      
      // Add numeric fields with proper validation
      if (data.builtUpArea && data.builtUpArea > 0) {
        formData.append('built_up_area', data.builtUpArea.toString());
      }
      if (data.carpetArea && data.carpetArea > 0) {
        formData.append('carpet_area', data.carpetArea.toString());
      }
      if (data.bedrooms && data.bedrooms > 0) {
        formData.append('bedrooms', data.bedrooms.toString());
      }
      if (data.bathrooms && data.bathrooms > 0) {
        formData.append('bathrooms', data.bathrooms.toString());
      }
      
      formData.append('facing', data.facing || '');
      formData.append('furnishing', data.furnishing || '');
      formData.append('property_age', data.propertyAge || '');
      
      // Add pricing fields with validation
      if (data.listingType === 'sell' && data.salePrice && data.salePrice > 0) {
        formData.append('sale_price', data.salePrice.toString());
      }
      if (data.listingType === 'rent' && data.monthlyRent && data.monthlyRent > 0) {
        formData.append('monthly_rent', data.monthlyRent.toString());
      }
      if (data.securityDeposit && data.securityDeposit > 0) {
        formData.append('security_deposit', data.securityDeposit.toString());
      }
      
      formData.append('possession_status', data.possessionStatus || '');
      formData.append('amenities', JSON.stringify(data.amenities || []));
      formData.append('status', 'active'); // Default status
      
      // Add the first image as the main photo
      if (data.images && data.images.length > 0) {
        console.log('Adding photo:', data.images[0].name, data.images[0].size);
        formData.append('photo', data.images[0]);
      }
      
      console.log('🔄 Submitting listing with FormData');
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'POST',
        body: formData,
        headers: {
          // Don't set Content-Type, let browser handle it for FormData
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit', // Don't send credentials to avoid CSRF issues
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ Listing created successfully:', result);
        
        // Upload documents if any
        if (data.requiredDocs && data.requiredDocs.length > 0) {
          const docUploadResult = await api.uploadPropertyDocuments(result.id, data.requiredDocs);
          if (!docUploadResult.success) {
            console.warn('Document upload failed:', docUploadResult.error);
          }
        }
        
        return { success: true, id: result.id?.toString() };
      } else {
        const errorText = await response.text();
        console.error('❌ API Error Response:', errorText);
        
        let errorMessage = 'Failed to create listing';
        try {
          const errorJson = JSON.parse(errorText);
          errorMessage = errorJson.error || errorJson.detail || JSON.stringify(errorJson);
        } catch {
          errorMessage = errorText || 'Unknown error occurred';
        }
        
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      console.error('❌ Network/API Error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Network error occurred'
      };
    }
  },

  // Upload file
  uploadFile: async (file: File): Promise<string> => {
    // Simulate file upload
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(URL.createObjectURL(file));
      }, 1000);
    });
  },

  // Fetch urgent sale properties - FIXED VERSION
  fetchUrgentSaleProperties: async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit',
      });
      
      if (response.ok) {
        const allProperties = await response.json();
        return allProperties
          .filter((property: any) => 
            property.listing_type?.toLowerCase() === 'urgent-sale' || 
            property.listing_type?.toLowerCase() === 'urgent_sale' ||
            property.listing_type?.toLowerCase() === 'urgent sale'
          )
          .map((property: any) => ({
            ...property,
            photo: property.primary_image?.url ? `http://localhost:8000${property.primary_image.url}` : null
          }));
      }
      return [];
    } catch (error) {
      console.error('Error fetching urgent sale properties:', error);
      return [];
    }
  },

  // Fetch sell properties for featured section - FIXED VERSION
  fetchSellProperties: async () => {
    try {
      console.log('🔄 Fetching sell properties...');
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit',
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const allProperties = await response.json();
        console.log('📊 Total properties received:', allProperties.length);
        
        // Filter only sell properties (check both 'sell', 'sale', and 'Sell')
        const sellProperties = allProperties
          .filter((property: any) => 
            property.listing_type?.toLowerCase() === 'sell' || 
            property.listing_type?.toLowerCase() === 'sale'
          )
          .map((property: any) => ({
            ...property,
            photo: property.primary_image?.url ? `http://localhost:8000${property.primary_image.url}` : null
          }));
          
        console.log('✅ Sell properties filtered:', sellProperties.length);
        return sellProperties;
      } else {
        const errorText = await response.text();
        console.warn('⚠️ API Error:', response.status, errorText);
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching sell properties:', error);
      return [];
    }
  },

  // Upload property media (images and video)
  uploadPropertyMedia: async (listingId: number, images: File[], video?: File) => {
    try {
      const formData = new FormData();
      
      // Add images
      images.forEach((image, index) => {
        formData.append('images', image);
      });
      
      // Add video if provided
      if (video) {
        formData.append('video', video);
      }
      
      const response = await fetch(`http://localhost:8000/api/listings/${listingId}/upload_media/`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit',
      });
      
      if (response.ok) {
        const result = await response.json();
        return { success: true, media: result.media };
      } else {
        const errorText = await response.text();
        return { success: false, error: errorText };
      }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Upload failed' };
    }
  },

  // Get property media
  getPropertyMedia: async (listingId: number) => {
    try {
      const response = await fetch(`http://localhost:8000/api/listings/${listingId}/media/`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit',
      });
      
      if (response.ok) {
        const media = await response.json();
        return {
          images: media.images.map((img: any) => ({
            ...img,
            url: `http://localhost:8000${img.url}`
          })),
          videos: media.videos.map((vid: any) => ({
            ...vid,
            url: `http://localhost:8000${vid.url}`,
            thumbnail: vid.thumbnail ? `http://localhost:8000${vid.thumbnail}` : null
          }))
        };
      }
      return { images: [], videos: [] };
    } catch (error) {
      console.error('Error fetching property media:', error);
      return { images: [], videos: [] };
    }
  },

  // Upload property documents
  uploadPropertyDocuments: async (listingId: number, documents: Array<{file: File, type: string}>) => {
    try {
      // Map frontend document types to backend values
      const mapDocumentType = (frontendType: string): string => {
        const typeMap: {[key: string]: string} = {
          'Property Ownership Documents': 'property_ownership',
          'Building Approvals': 'building_approvals', 
          'Property Tax Receipts': 'tax_receipts',
          'NOC Certificates': 'noc_certificates',
          'Floor Plans': 'floor_plans',
          'Other': 'other'
        };
        return typeMap[frontendType] || 'other';
      };
      
      const formData = new FormData();
      
      // Add documents and their mapped types
      documents.forEach((doc, index) => {
        const mappedType = mapDocumentType(doc.type);
        formData.append('documents', doc.file);
        formData.append('document_types', mappedType);
      });
      
      const response = await fetch(`http://localhost:8000/api/listings/${listingId}/upload_documents/`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
        mode: 'cors',
        credentials: 'omit',
      });
      
      if (response.ok) {
        const result = await response.json();
        return { success: true, documents: result.documents };
      } else {
        const errorText = await response.text();
        return { success: false, error: errorText };
      }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Upload failed' };
    }
  }
};