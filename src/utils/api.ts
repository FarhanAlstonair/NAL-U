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

  // Submit listing - SAFE VERSION
  submitListing: async (data: ListingFormData): Promise<{ success: boolean; id?: string; error?: string }> => {
    try {
      // Create FormData for file upload
      const formData = new FormData();
      
      // Add basic fields
      formData.append('title', data.title);
      formData.append('description', data.description || '');
      formData.append('listing_type', data.listingType);
      formData.append('property_type', data.propertyType);
      formData.append('address', data.address);
      formData.append('city', data.city);
      formData.append('locality', data.locality || '');
      formData.append('pincode', data.pincode || '');
      
      // Add numeric fields
      if (data.builtUpArea) formData.append('built_up_area', data.builtUpArea.toString());
      if (data.carpetArea) formData.append('carpet_area', data.carpetArea.toString());
      if (data.bedrooms) formData.append('bedrooms', data.bedrooms.toString());
      if (data.bathrooms) formData.append('bathrooms', data.bathrooms.toString());
      
      formData.append('facing', data.facing || '');
      formData.append('furnishing', data.furnishing || '');
      formData.append('property_age', data.propertyAge || '');
      
      // Add pricing fields
      if (data.salePrice) formData.append('sale_price', data.salePrice.toString());
      if (data.monthlyRent) formData.append('monthly_rent', data.monthlyRent.toString());
      if (data.securityDeposit) formData.append('security_deposit', data.securityDeposit.toString());
      
      formData.append('possession_status', data.possessionStatus || '');
      formData.append('amenities', JSON.stringify(data.amenities || []));
      
      // Add urgent sale fields if applicable
      if (data.listingType === 'urgent-sale') {
        if (data.urgentSaleStartDate) formData.append('urgent_sale_start_date', data.urgentSaleStartDate);
        if (data.urgentSaleStartTime) formData.append('urgent_sale_start_time', data.urgentSaleStartTime);
        if (data.urgentSaleEndDate) formData.append('urgent_sale_end_date', data.urgentSaleEndDate);
        if (data.urgentSaleEndTime) formData.append('urgent_sale_end_time', data.urgentSaleEndTime);
      }
      
      // Add the first image as the main photo
      if (data.images && data.images.length > 0) {
        console.log('Adding photo:', data.images[0].name, data.images[0].size);
        formData.append('photo', data.images[0]);
      } else {
        console.log('No images found in data.images');
      }
      
      // Debug FormData contents
      console.log('FormData contents:');
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }
      
      console.log('🔄 Submitting listing with FormData');
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'POST',
        body: formData, // Don't set Content-Type header, let browser set it with boundary
        // Add timeout and other safety measures
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Listing created:', result);
        return { success: true, id: result.id };
      } else {
        const error = await response.json();
        console.error('API Error:', error);
        return { success: false, error: error.detail || 'Failed to create listing' };
      }
    } catch (error) {
      console.error('API Error:', error);
      return { success: false };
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

  // Fetch urgent sale properties
  fetchUrgentSaleProperties: async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const allProperties = await response.json();
        // Filter only urgent-sale properties - photo URL already includes full path
        return allProperties
          .filter((property: any) => property.listing_type === 'urgent-sale')
          .map((property: any) => ({
            ...property,
            photo: property.photo || null
          }));
      }
      return [];
    } catch (error) {
      console.error('Error fetching urgent sale properties:', error);
      return [];
    }
  },

  // Fetch sell properties for featured section - SAFE VERSION
  fetchSellProperties: async () => {
    try {
      console.log('🔄 Fetching sell properties...');
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (response.ok) {
        const allProperties = await response.json();
        console.log('📊 Total properties received:', allProperties.length);
        
        // Filter only sell properties - photo URL already includes full path
        const sellProperties = allProperties
          .filter((property: any) => property.listing_type === 'sell')
          .map((property: any) => ({
            ...property,
            photo: property.photo || null
          }));
          
        console.log('✅ Sell properties filtered:', sellProperties.length);
        return sellProperties;
      } else {
        console.warn('⚠️ API responded with status:', response.status);
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching sell properties:', error);
      return [];
    }
  }
};