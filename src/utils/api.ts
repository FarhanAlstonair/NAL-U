import { ListingFormData } from '../types/listing';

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

  // Submit listing
  submitListing: async (data: ListingFormData): Promise<{ success: boolean; id?: string }> => {
    try {
      // Convert files to base64 blobs
      const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      };

      const processFiles = async (files: File[]) => {
        const processed = [];
        for (const file of files) {
          const base64 = await fileToBase64(file);
          processed.push({
            name: file.name,
            type: file.type,
            size: file.size,
            data: base64
          });
        }
        return processed;
      };

      const cleanData = {
        ...data,
        price: Number(data.price),
        images: await processFiles(data.images || []),
        videos: await processFiles(data.videos || []),
        documents: await processFiles(data.documents || []),
        requiredDocs: data.requiredDocs ? await Promise.all(
          data.requiredDocs.map(async (doc) => ({
            type: doc.type,
            file: {
              name: doc.file.name,
              type: doc.file.type,
              size: doc.file.size,
              data: await fileToBase64(doc.file)
            }
          }))
        ) : []
      };
      
      // Map to Django backend format
      const backendData = {
        title: data.title,
        description: data.description || '',
        listing_type: data.listingType,
        property_type: data.propertyType,
        address: data.address,
        city: data.city,
        locality: data.locality || '',
        pincode: data.pincode,
        built_up_area: data.builtUpArea ? parseInt(data.builtUpArea.toString()) : null,
        carpet_area: data.carpetArea ? parseInt(data.carpetArea.toString()) : null,
        bedrooms: data.bedrooms ? parseInt(data.bedrooms.toString()) : null,
        bathrooms: data.bathrooms ? parseInt(data.bathrooms.toString()) : null,
        facing: data.facing || '',
        furnishing: data.furnishing || '',
        property_age: data.propertyAge || '',
        sale_price: data.salePrice ? parseFloat(data.salePrice.toString()) : null,
        monthly_rent: data.monthlyRent ? parseFloat(data.monthlyRent.toString()) : null,
        security_deposit: data.securityDeposit ? parseFloat(data.securityDeposit.toString()) : null,
        possession_status: data.possessionStatus || '',
        amenities: data.amenities || []
      };
      
      console.log('Submitting data:', backendData);
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(backendData)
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
  }
};