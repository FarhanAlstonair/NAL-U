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

  // Submit listing - COMPLETE VERSION
  submitListing: async (data: ListingFormData): Promise<{ success: boolean; id?: string; error?: string }> => {
    try {
      // Create FormData for file upload
      const formData = new FormData();
      
      // Personal Details
      formData.append('owner_name', data.ownerName || 'Unknown Owner');
      formData.append('company_name', data.companyName || '');
      formData.append('mobile', data.mobile || '0000000000');
      formData.append('email', data.email || 'unknown@example.com');
      
      // Property Info
      formData.append('title', data.title);
      formData.append('description', data.description || '');
      formData.append('category', data.category || '');
      if (data.price) formData.append('price', data.price.toString());
      formData.append('specifications', JSON.stringify(data.specifications || []));
      
      // Listing & Property Type
      formData.append('listing_type', data.listingType);
      formData.append('property_type', data.propertyType);
      
      // Property Details
      if (data.builtUpArea) formData.append('built_up_area', data.builtUpArea.toString());
      if (data.carpetArea) formData.append('carpet_area', data.carpetArea.toString());
      if (data.plotArea) formData.append('plot_area', data.plotArea.toString());
      if (data.superArea) formData.append('super_area', data.superArea.toString());
      if (data.bedrooms) formData.append('bedrooms', data.bedrooms.toString());
      if (data.bathrooms) formData.append('bathrooms', data.bathrooms.toString());
      if (data.balconies) formData.append('balconies', data.balconies.toString());
      formData.append('floor_number', data.floorNumber || '');
      formData.append('total_floors', data.totalFloors || '');
      formData.append('facing', data.facing || '');
      formData.append('furnishing', data.furnishing || '');
      formData.append('property_age', data.propertyAge || '');
      formData.append('lease_terms', data.leaseTerms || '');
      formData.append('common_facilities', JSON.stringify(data.commonFacilities || []));
      
      // Pricing
      if (data.salePrice) formData.append('sale_price', data.salePrice.toString());
      if (data.pricePerSqFt) formData.append('price_per_sqft', data.pricePerSqFt.toString());
      if (data.monthlyRent) formData.append('monthly_rent', data.monthlyRent.toString());
      if (data.securityDeposit) formData.append('security_deposit', data.securityDeposit.toString());
      formData.append('price_negotiable', data.priceNegotiable ? 'true' : 'false');
      formData.append('loan_availability', data.loanAvailability ? 'true' : 'false');
      formData.append('possession_status', data.possessionStatus || '');
      
      // Bidding specific
      if (data.startingBiddingPrice) formData.append('starting_bidding_price', data.startingBiddingPrice.toString());
      if (data.minimumIncrement) formData.append('minimum_increment', data.minimumIncrement.toString());
      if (data.reservePrice) formData.append('reserve_price', data.reservePrice.toString());
      if (data.auctionStartDate) formData.append('auction_start_date', data.auctionStartDate);
      if (data.auctionStartTime) formData.append('auction_start_time', data.auctionStartTime);
      if (data.auctionEndDate) formData.append('auction_end_date', data.auctionEndDate);
      if (data.auctionEndTime) formData.append('auction_end_time', data.auctionEndTime);
      formData.append('timezone', data.timezone || '');
      if (data.urgentSaleStartDate) formData.append('urgent_sale_start_date', data.urgentSaleStartDate);
      if (data.urgentSaleStartTime) formData.append('urgent_sale_start_time', data.urgentSaleStartTime);
      if (data.urgentSaleEndDate) formData.append('urgent_sale_end_date', data.urgentSaleEndDate);
      if (data.urgentSaleEndTime) formData.append('urgent_sale_end_time', data.urgentSaleEndTime);
      if (data.actualPrice) formData.append('actual_price', data.actualPrice.toString());
      if (data.depositRequirement) formData.append('deposit_requirement', data.depositRequirement.toString());
      if (data.bidderRegistrationFee) formData.append('bidder_registration_fee', data.bidderRegistrationFee.toString());
      formData.append('auction_eligibility', data.auctionEligibility || '');
      
      // Location
      formData.append('city', data.city);
      formData.append('locality', data.locality || '');
      formData.append('address', data.address);
      formData.append('landmark', data.landmark || '');
      formData.append('pincode', data.pincode || '');
      if (data.latitude) formData.append('latitude', data.latitude.toString());
      if (data.longitude) formData.append('longitude', data.longitude.toString());
      formData.append('nearby_places', JSON.stringify(data.nearbyPlaces || []));
      
      // Features
      formData.append('amenities', JSON.stringify(data.amenities || []));
      formData.append('features', JSON.stringify(data.features || []));
      formData.append('highlights', JSON.stringify(data.highlights || []));
      
      // Media - Images
      if (data.images && data.images.length > 0) {
        formData.append('photo', data.images[0]);
        const imageUrls = data.images.map((_, index) => `image_${index}.jpg`);
        formData.append('images', JSON.stringify(imageUrls));
      }
      
      // Media - Videos
      if (data.videos && data.videos.length > 0) {
        const videoUrls = data.videos.map((_, index) => `video_${index}.mp4`);
        formData.append('videos', JSON.stringify(videoUrls));
      }
      
      // Media - Plans
      if (data.housePlan) formData.append('house_plan', data.housePlan);
      if (data.threeDPlan) formData.append('three_d_plan', data.threeDPlan);
      if (data.threeSixtyView) formData.append('three_sixty_view', data.threeSixtyView);
      formData.append('virtual_tours', JSON.stringify(data.virtualTours || []));
      
      // Contact & Verification
      formData.append('contact_type', data.contactType || 'owner');
      formData.append('kyc_verified', data.kycVerified ? 'true' : 'false');
      formData.append('phone_verified', data.phoneVerified ? 'true' : 'false');
      formData.append('email_verified', data.emailVerified ? 'true' : 'false');
      
      // Debug FormData contents
      console.log('FormData contents (ALL FIELDS):');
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
  },

  // Fetch bidding properties
  fetchBiddingProperties: async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const allProperties = await response.json();
        return allProperties
          .filter((property: any) => property.listing_type === 'bidding')
          .map((property: any) => ({
            ...property,
            photo: property.photo || null
          }));
      }
      return [];
    } catch (error) {
      console.error('Error fetching bidding properties:', error);
      return [];
    }
  }
};