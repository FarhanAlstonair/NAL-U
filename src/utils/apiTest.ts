// Separate API test file to verify backend connection without affecting main components
export const testAPI = {
  // Test basic connection
  testConnection: async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Backend connection successful');
        console.log('Total properties:', data.length);
        return { success: true, data };
      } else {
        console.log('❌ Backend responded with error:', response.status);
        return { success: false, error: response.status };
      }
    } catch (error) {
      console.log('❌ Backend connection failed:', error);
      return { success: false, error };
    }
  },

  // Test fetching sell properties specifically
  testFetchSellProperties: async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const allProperties = await response.json();
        const sellProperties = allProperties.filter((property: any) => property.listing_type === 'sell');
        console.log('✅ Sell properties fetched successfully');
        console.log('Sell properties count:', sellProperties.length);
        sellProperties.forEach((prop: any) => {
          console.log(`- ${prop.title} (ID: ${prop.id}, Photo: ${prop.photo ? 'Yes' : 'No'})`);
        });
        return { success: true, data: sellProperties };
      } else {
        console.log('❌ Failed to fetch sell properties:', response.status);
        return { success: false, error: response.status };
      }
    } catch (error) {
      console.log('❌ Error fetching sell properties:', error);
      return { success: false, error };
    }
  },

  // Test image upload functionality
  testImageUpload: async () => {
    try {
      // Create a test FormData with minimal data
      const formData = new FormData();
      formData.append('title', 'Test Property');
      formData.append('listing_type', 'sell');
      formData.append('property_type', 'apartment');
      formData.append('address', 'Test Address');
      formData.append('city', 'Test City');
      formData.append('locality', 'Test Locality');
      formData.append('pincode', '123456');
      formData.append('sale_price', '1000000');

      console.log('🧪 Testing property submission (without image)...');
      const response = await fetch('http://localhost:8000/api/listings/', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Property submission test successful');
        console.log('Created property ID:', result.id);
        return { success: true, data: result };
      } else {
        const error = await response.json();
        console.log('❌ Property submission test failed:', error);
        return { success: false, error };
      }
    } catch (error) {
      console.log('❌ Property submission test error:', error);
      return { success: false, error };
    }
  }
};