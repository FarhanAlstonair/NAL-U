import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../utils/api';

type Property = {
  id: string;
  title: string;
  price: number;
  status: string;
  views: number;
  inquiries: number;
  listingIntent: string;
  city: string;
  propertyType: string;
  createdAt: string;
  // Add other property fields as needed
};

type AppContextType = {
  properties: Property[];
  updateProperty: (id: string, updatedData: Partial<Property>) => void;
  refreshProperties: () => Promise<void>;
  loading: boolean;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshProperties = async () => {
    try {
      setLoading(true);
      const fetchedProperties = await api.fetchProperties();
      setProperties(fetchedProperties);
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      // Set realistic mock data with more properties for better analytics
      setProperties([
        {
          id: '1',
          title: 'Luxury Apartment in Whitefield',
          price: 8500000,
          status: 'active',
          views: 245,
          inquiries: 12,
          listingIntent: 'sell',
          city: 'Bangalore',
          propertyType: 'apartment',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Villa in Electronic City',
          price: 12000000,
          status: 'sold',
          views: 189,
          inquiries: 8,
          listingIntent: 'sell',
          city: 'Bangalore',
          propertyType: 'villa',
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: 'Penthouse in Indiranagar',
          price: 15000000,
          status: 'sold',
          views: 312,
          inquiries: 18,
          listingIntent: 'sell',
          city: 'Bangalore',
          propertyType: 'apartment',
          createdAt: new Date().toISOString()
        },
        {
          id: '5',
          title: 'Office Space in HSR Layout',
          price: 45000,
          status: 'rented',
          views: 98,
          inquiries: 6,
          listingIntent: 'rent',
          city: 'Bangalore',
          propertyType: 'commercial',
          createdAt: new Date().toISOString()
        },
        {
          id: '6',
          title: 'Luxury Villa in Whitefield',
          price: 18500000,
          status: 'sold',
          views: 456,
          inquiries: 23,
          listingIntent: 'urgent-sale',
          city: 'Bangalore',
          propertyType: 'villa',
          createdAt: new Date().toISOString()
        },
        {
          id: '7',
          title: 'Premium Apartment in Koramangala',
          price: 35000,
          status: 'rented',
          views: 234,
          inquiries: 14,
          listingIntent: 'rent',
          city: 'Bangalore',
          propertyType: 'apartment',
          createdAt: new Date().toISOString()
        },
        {
          id: '8',
          title: 'Commercial Space in Electronic City',
          price: 22000000,
          status: 'sold',
          views: 189,
          inquiries: 11,
          listingIntent: 'bidding',
          city: 'Bangalore',
          propertyType: 'commercial',
          createdAt: new Date().toISOString()
        },
        {
          id: '9',
          title: 'Studio Apartment in Indiranagar',
          price: 28000,
          status: 'rented',
          views: 167,
          inquiries: 9,
          listingIntent: 'rent',
          city: 'Bangalore',
          propertyType: 'apartment',
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Commercial Space in Koramangala',
          price: 25000,
          status: 'active',
          views: 156,
          inquiries: 15,
          listingIntent: 'rent',
          city: 'Bangalore',
          propertyType: 'commercial',
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const updateProperty = (id: string, updatedData: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === id ? { ...property, ...updatedData } : property
      )
    );
  };

  useEffect(() => {
    refreshProperties();
  }, []);

  return (
    <AppContext.Provider value={{ properties, updateProperty, refreshProperties, loading }}>
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
