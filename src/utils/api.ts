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
      
      console.log('Submitting data:', cleanData);
      const response = await fetch('http://localhost:80/Master-Code-NAL/api/properties.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanData)
      });
      
      const responseText = await response.text();
      console.log('Raw API Response:', responseText);
      
      try {
        const result = JSON.parse(responseText);
        console.log('Parsed API Response:', result);
        return result;
      } catch (e) {
        console.error('JSON Parse Error:', e);
        return { success: false, error: 'Invalid JSON response' };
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