export type FormStep = 'details' | 'documents' | 'intent' | 'location' | 'media' | 'review';

export interface FormStepProps {
  onNext?: () => void;
  onPrev?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
  isEdit?: boolean;
}

export interface Property {
  id: string;
  title: string;
  type: string;
  bhk?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  area: number;
  price: number;
  listingIntent: string;
  status: string;
  amenities: string[];
  customAmenities: string[];
  virtualTour?: string;
  sellerType?: string;
  biddingEnabled?: boolean;
  coordinates?: { lat: number; lng: number };
  views: number;
  inquiries: number;
  createdAt: string;
  updatedAt: string;
  description?: string;
  images?: (string | { url: string; image?: string; thumbnail_url?: string })[];
  videos?: (string | { url: string; thumbnail_url?: string; title?: string })[];
  imageCategories?: Record<string, unknown>;
  // Additional property details
  bathrooms?: number;
  facing?: string;
  furnishing?: string;
  propertyAge?: string;
  possessionStatus?: string;
  nearbyPlaces?: string[];
  propertyHighlights?: string[];
}

export interface PropertyFormData {
  title: string;
  type: 'apartment' | 'house' | 'villa' | 'commercial';
  bhk?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  area: number;
  price: number;
  listingIntent: 'sale' | 'rent' | 'urgent-sale';
  amenities: string[];
  customAmenities: string[];
  sellerType: 'owner' | 'agent' | 'company';
  description: string;
  images: File[];
  videos: File[];
  virtualTour?: string;
  imageCategories: Record<string, File[]>;
  documents: File[];
  requiredDocuments: File[];
  projectBrochure?: File;
  biddingEnabled: boolean;
  termsAccepted: boolean;
  coordinates?: { lat: number; lng: number };
}