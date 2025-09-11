export interface ListingFormData {
  // Personal Details
  ownerName: string;
  companyName?: string;
  mobile: string;
  email: string;
  
  // Property Title
  title: string;
  description?: string;
  category?: string;
  price?: number;
  specifications?: string[];
  
  // Listing Type
  listingType: 'sell' | 'rent' | 'urgent-sale' | 'bidding';
  
  // Property Type
  propertyType: 'apartment' | 'villa' | 'house' | 'commercial' | 'pg-coliving';
  
  // Property Details (Conditional)
  builtUpArea?: number;
  carpetArea?: number;
  plotArea?: number;
  superArea?: number;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  floorNumber?: string;
  totalFloors?: string;
  facing: string;
  furnishing: string;
  propertyAge: string;
  parking?: string;
  garden?: boolean;
  leaseTerms?: string;
  commonFacilities?: string[];
  
  // Pricing (Conditional by Listing Type)
  salePrice?: number;
  pricePerSqFt?: number;
  monthlyRent?: number;
  securityDeposit?: number;
  priceNegotiable: boolean;
  loanAvailability: boolean;
  possessionStatus: string;
  
  // Bidding specific
  startingBiddingPrice?: number;
  minimumIncrement?: number;
  reservePrice?: number;
  auctionStartDate?: string;
  auctionEndDate?: string;
  depositRequirement?: number;
  bidderRegistrationFee?: number;
  
  // Location
  city: string;
  locality: string;
  address: string;
  landmark?: string;
  pincode?: string;
  coordinates?: { lat: number; lng: number };
  nearbyPlaces?: string[];
  
  // Amenities & Features
  amenities: string[];
  features: string[];
  
  // Property Highlights
  highlights: string[];
  
  // Media
  images: File[];
  videos: File[];
  virtualTours?: string[];
  imageCategories: { [key: string]: File[] };
  
  // Documents
  documents: File[];
  requiredDocs: { file: File; type: string }[];
  
  // Contact & Verification
  contactType: 'owner' | 'agent';
  kycVerified: boolean;
  phoneVerified: boolean;
  emailVerified: boolean;
}

export interface FormStep {
  id: string;
  title: string;
  component: React.ComponentType<FormStepProps>;
}

export interface FormStepProps {
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}