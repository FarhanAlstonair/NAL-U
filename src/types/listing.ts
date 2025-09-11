export interface ListingFormData {
  // Basic Info
  title: string;
  category: string;
  description: string;
  
  // Details
  price: number;
  specifications: string[];
  features: string[];
  
  // Documents
  documents: File[];
  requiredDocs: { file: File; type: string }[];
  
  // Location
  address: string;
  city: string;
  coordinates?: { lat: number; lng: number };
  pincode: string;
  locality: string;
  landmark?: string;
  propertyAge: string;
  floorNumber?: string;
  totalFloors?: string;
  facing: string;
  
  // Media
  images: File[];
  videos: File[];
  imageCategories: { [key: string]: File[] };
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