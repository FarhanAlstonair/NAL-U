import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, Edit, MapPin, FileText, Image, Video } from 'lucide-react';

// Types
interface ListingFormData {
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

// Validation
const validation = {
  required: (message: string) => ({
    required: message
  }),
  minLength: (min: number, message: string) => ({
    minLength: { value: min, message }
  }),
  maxLength: (max: number, message: string) => ({
    maxLength: { value: max, message }
  }),
  pattern: (pattern: RegExp, message: string) => ({
    pattern: { value: pattern, message }
  }),
  min: (min: number, message: string) => ({
    min: { value: min, message }
  })
};

export const ListingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const methods = useForm<ListingFormData>({
    defaultValues: {
      priceNegotiable: false,
      loanAvailability: false,
      amenities: [],
      features: [],
      highlights: [],
      images: [],
      videos: [],
      documents: [],
      requiredDocs: [],
      contactType: 'owner',
      kycVerified: false,
      phoneVerified: false,
      emailVerified: false
    }
  });

  const { register, formState: { errors }, trigger, watch, setValue, handleSubmit } = methods;

  const steps = [
    { title: 'Basic Info', component: 'page1' },
    { title: 'Details & Pricing', component: 'page2' },
    { title: 'Location & Media', component: 'page3' },
    { title: 'Documents', component: 'page4' },
    { title: 'Review & Submit', component: 'review' }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Page 1: Basic Info Component
  const Page1BasicInfo = () => {
    const selectedListingType = watch('listingType');
    const selectedPropertyType = watch('propertyType');

    const handleNext = async () => {
      const isValid = await trigger(['ownerName', 'mobile', 'email', 'title', 'listingType', 'propertyType']);
      if (isValid) nextStep();
    };

    const listingTypes = [
      { value: 'sell', label: 'Sell' },
      { value: 'rent', label: 'Rent' },
      { value: 'urgent-sale', label: 'Urgent Sale' },
      { value: 'bidding', label: 'Bidding' }
    ];

    const propertyTypes = [
      { value: 'apartment', label: 'Apartment' },
      { value: 'villa', label: 'Villa' },
      { value: 'house', label: 'House' },
      { value: 'commercial', label: 'Commercial' },
      { value: 'pg-coliving', label: 'PG/Co-living' }
    ];

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8"
      >
        {/* Personal Details */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                {...register('ownerName', validation.required('Name is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter your full name"
              />
              {errors.ownerName && <p className="mt-1 text-sm text-red-600">{errors.ownerName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
              <input
                type="text"
                {...register('companyName')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Company name (if any)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number *</label>
              <input
                type="tel"
                {...register('mobile', validation.required('Mobile number is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter mobile number"
              />
              {errors.mobile && <p className="mt-1 text-sm text-red-600">{errors.mobile.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input
                type="email"
                {...register('email', validation.required('Email is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter email address"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>
        </div>

        {/* Property Title */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Title</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Title *</label>
            <input
              type="text"
              {...register('title', validation.required('Property title is required'))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              placeholder="e.g., Luxury 3BHK Apartment with Sea View"
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Description</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Description</label>
            <textarea
              {...register('description')}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              placeholder="Describe your property in detail..."
            />
          </div>
        </div>

        {/* Listing Type */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Listing Type</h3>
          <input type="hidden" {...register('listingType', validation.required('Please select listing type'))} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {listingTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setValue('listingType', type.value as any)}
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  selectedListingType === type.value
                    ? 'border-[#0056D2] bg-blue-50 text-[#0056D2]'
                    : 'border-gray-200 hover:border-gray-300 text-gray-900'
                }`}
              >
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
          {errors.listingType && <p className="mt-2 text-sm text-red-600">{errors.listingType.message}</p>}
        </div>

        {/* Property Type */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Type</h3>
          <input type="hidden" {...register('propertyType', validation.required('Please select property type'))} />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {propertyTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setValue('propertyType', type.value as any)}
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  selectedPropertyType === type.value
                    ? 'border-[#0056D2] bg-blue-50 text-[#0056D2]'
                    : 'border-gray-200 hover:border-gray-300 text-gray-900'
                }`}
              >
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
          {errors.propertyType && <p className="mt-2 text-sm text-red-600">{errors.propertyType.message}</p>}
        </div>

        <div className="flex justify-between pt-6">
          <div></div>
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
          >
            Next: Property Details
          </button>
        </div>
      </motion.div>
    );
  };

  // Page 2: Details & Pricing Component
  const Page2DetailsPrice = () => {
    const propertyType = watch('propertyType');
    const listingType = watch('listingType');

    const handleNext = async () => {
      const fieldsToValidate = ['facing', 'furnishing', 'propertyAge'];
      
      if (propertyType === 'apartment') {
        fieldsToValidate.push('builtUpArea', 'carpetArea', 'bedrooms', 'bathrooms');
      } else if (propertyType === 'villa' || propertyType === 'house') {
        fieldsToValidate.push('plotArea', 'builtUpArea', 'bedrooms', 'bathrooms');
      } else if (propertyType === 'commercial') {
        fieldsToValidate.push('carpetArea', 'superArea');
      } else if (propertyType === 'pg-coliving') {
        fieldsToValidate.push('carpetArea', 'bedrooms', 'bathrooms');
      }

      if (listingType === 'sell' || listingType === 'urgent-sale') {
        fieldsToValidate.push('salePrice', 'possessionStatus');
      } else if (listingType === 'rent') {
        fieldsToValidate.push('monthlyRent', 'securityDeposit', 'possessionStatus');
      } else if (listingType === 'bidding') {
        fieldsToValidate.push('startingBiddingPrice', 'minimumIncrement', 'reservePrice', 'auctionStartDate', 'auctionEndDate');
      }

      const isValid = await trigger(fieldsToValidate as any);
      if (isValid) nextStep();
    };

    const renderPropertyDetails = () => {
      switch (propertyType) {
        case 'apartment':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Built-up Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('builtUpArea', validation.required('Built-up area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter built-up area"
                />
                {errors.builtUpArea && <p className="mt-1 text-sm text-red-600">{errors.builtUpArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carpet Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('carpetArea', validation.required('Carpet area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter carpet area"
                />
                {errors.carpetArea && <p className="mt-1 text-sm text-red-600">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms *</label>
                <select
                  {...register('bedrooms', validation.required('Number of bedrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bedrooms</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="5">5+ BHK</option>
                </select>
                {errors.bedrooms && <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms *</label>
                <select
                  {...register('bathrooms', validation.required('Number of bathrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bathrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
                {errors.bathrooms && <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Floor Number</label>
                <input
                  type="text"
                  {...register('floorNumber')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="e.g., 5th Floor"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Total Floors</label>
                <input
                  type="text"
                  {...register('totalFloors')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Total floors in building"
                />
              </div>
            </div>
          );

        case 'villa':
        case 'house':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Plot Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('plotArea', validation.required('Plot area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter plot area"
                />
                {errors.plotArea && <p className="mt-1 text-sm text-red-600">{errors.plotArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Built-up Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('builtUpArea', validation.required('Built-up area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter built-up area"
                />
                {errors.builtUpArea && <p className="mt-1 text-sm text-red-600">{errors.builtUpArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms *</label>
                <select
                  {...register('bedrooms', validation.required('Number of bedrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bedrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
                {errors.bedrooms && <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms *</label>
                <select
                  {...register('bathrooms', validation.required('Number of bathrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bathrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
                {errors.bathrooms && <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Parking</label>
                <select
                  {...register('parking')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select parking</option>
                  <option value="1">1 Car</option>
                  <option value="2">2 Cars</option>
                  <option value="3">3+ Cars</option>
                  <option value="none">No Parking</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Garden</label>
                <select
                  {...register('garden')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
            </div>
          );

        case 'commercial':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carpet Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('carpetArea', validation.required('Carpet area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter carpet area"
                />
                {errors.carpetArea && <p className="mt-1 text-sm text-red-600">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Super Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('superArea', validation.required('Super area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter super area"
                />
                {errors.superArea && <p className="mt-1 text-sm text-red-600">{errors.superArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Floors</label>
                <input
                  type="number"
                  {...register('totalFloors')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Number of floors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Parking</label>
                <select
                  {...register('parking')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select parking</option>
                  <option value="available">Available</option>
                  <option value="not-available">Not Available</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Lease Terms</label>
                <textarea
                  {...register('leaseTerms')}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter lease terms and conditions"
                />
              </div>
            </div>
          );

        case 'pg-coliving':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carpet Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('carpetArea', validation.required('Carpet area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter carpet area"
                />
                {errors.carpetArea && <p className="mt-1 text-sm text-red-600">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms *</label>
                <select
                  {...register('bedrooms', validation.required('Number of bedrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bedrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
                {errors.bedrooms && <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms *</label>
                <select
                  {...register('bathrooms', validation.required('Number of bathrooms is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select bathrooms</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
                {errors.bathrooms && <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Common Facilities</label>
                <textarea
                  {...register('commonFacilities')}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="List common facilities (e.g., WiFi, Kitchen, Laundry, etc.)"
                />
              </div>
            </div>
          );

        default:
          return null;
      }
    };

    const renderPricingDetails = () => {
      switch (listingType) {
        case 'sell':
        case 'urgent-sale':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sale Price (₹) *</label>
                <input
                  type="number"
                  {...register('salePrice', validation.required('Sale price is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter sale price"
                />
                {errors.salePrice && <p className="mt-1 text-sm text-red-600">{errors.salePrice.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Possession Status *</label>
                <select
                  {...register('possessionStatus', validation.required('Possession status is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select possession status</option>
                  <option value="ready-to-move">Ready to Move</option>
                  <option value="under-construction">Under Construction</option>
                  <option value="new-launch">New Launch</option>
                </select>
                {errors.possessionStatus && <p className="mt-1 text-sm text-red-600">{errors.possessionStatus.message}</p>}
              </div>
            </div>
          );

        case 'rent':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Rent (₹) *</label>
                <input
                  type="number"
                  {...register('monthlyRent', validation.required('Monthly rent is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter monthly rent"
                />
                {errors.monthlyRent && <p className="mt-1 text-sm text-red-600">{errors.monthlyRent.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Security Deposit (₹) *</label>
                <input
                  type="number"
                  {...register('securityDeposit', validation.required('Security deposit is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter security deposit"
                />
                {errors.securityDeposit && <p className="mt-1 text-sm text-red-600">{errors.securityDeposit.message}</p>}
              </div>
            </div>
          );

        case 'bidding':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Starting Bidding Price (₹) *</label>
                <input
                  type="number"
                  {...register('startingBiddingPrice', validation.required('Starting bidding price is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter starting price"
                />
                {errors.startingBiddingPrice && <p className="mt-1 text-sm text-red-600">{errors.startingBiddingPrice.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reserve Price (₹) *</label>
                <input
                  type="number"
                  {...register('reservePrice', validation.required('Reserve price is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Reserve/Acceptable price"
                />
                {errors.reservePrice && <p className="mt-1 text-sm text-red-600">{errors.reservePrice.message}</p>}
              </div>
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8"
      >
        {/* Property Details */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Details</h2>
          <p className="text-gray-600 mb-6">Provide detailed information about your property</p>
          
          {renderPropertyDetails()}

          {/* Common Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Facing *</label>
              <select
                {...register('facing', validation.required('Facing direction is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select facing</option>
                <option value="north">North</option>
                <option value="south">South</option>
                <option value="east">East</option>
                <option value="west">West</option>
                <option value="north-east">North-East</option>
                <option value="north-west">North-West</option>
                <option value="south-east">South-East</option>
                <option value="south-west">South-West</option>
              </select>
              {errors.facing && <p className="mt-1 text-sm text-red-600">{errors.facing.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Furnishing *</label>
              <select
                {...register('furnishing', validation.required('Furnishing status is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select furnishing</option>
                <option value="fully-furnished">Fully Furnished</option>
                <option value="semi-furnished">Semi Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
              {errors.furnishing && <p className="mt-1 text-sm text-red-600">{errors.furnishing.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Age *</label>
              <select
                {...register('propertyAge', validation.required('Property age is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select age</option>
                <option value="0-1">0-1 Years</option>
                <option value="1-5">1-5 Years</option>
                <option value="5-10">5-10 Years</option>
                <option value="10-15">10-15 Years</option>
                <option value="15+">15+ Years</option>
              </select>
              {errors.propertyAge && <p className="mt-1 text-sm text-red-600">{errors.propertyAge.message}</p>}
            </div>
          </div>
        </div>

        {/* Pricing */}
        {listingType && (
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Pricing Details</h3>
            {renderPricingDetails()}
          </div>
        )}

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
          >
            Next: Location & Media
          </button>
        </div>
      </motion.div>
    );
  };

  // Page 3: Location & Media Component
  const Page3LocationMedia = () => {
    const handleNext = async () => {
      const isValid = await trigger(['address', 'city', 'pincode', 'locality']);
      if (isValid) nextStep();
    };

    const cities = [
      'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
      'Pune', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur'
    ];

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Location</h2>
          <p className="text-gray-600">Provide the complete address of your property</p>
        </div>

        <div className="space-y-6">
          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Address *</label>
            <textarea
              {...register('address', validation.required('Address is required'))}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              placeholder="Enter complete property address"
            />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
          </div>

          {/* City and Locality */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
              <select
                {...register('city', validation.required('City is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Locality *</label>
              <input
                type="text"
                {...register('locality', validation.required('Locality is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="e.g., Koramangala"
              />
              {errors.locality && <p className="mt-1 text-sm text-red-600">{errors.locality.message}</p>}
            </div>
          </div>

          {/* Pincode and Landmark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
              <input
                type="text"
                {...register('pincode', validation.required('Pincode is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="e.g., 560001"
              />
              {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nearby Landmark</label>
              <input
                type="text"
                {...register('landmark')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="e.g., Near Metro Station"
              />
            </div>
          </div>


        </div>

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
          >
            Next: Documents
          </button>
        </div>
      </motion.div>
    );
  };

  // Page 4: Documents Component
  const Page4Documents = () => {
    const [selectedDocType, setSelectedDocType] = useState('');
    const documents = watch('documents') || [];
    const requiredDocs = watch('requiredDocs') || [];

    const documentTypes = [
      'Property Ownership Documents',
      'Building Approvals',
      'Property Tax Receipts',
      'NOC Certificates',
      'Floor Plans',
      'Other'
    ];

    const handleFileUpload = (files: FileList | null, docType: string) => {
      if (!files || !docType) return;

      const fileArray = Array.from(files);
      const newDocs = fileArray.map(file => ({ file, type: docType }));
      
      setValue('requiredDocs', [...requiredDocs, ...newDocs]);
      setValue('documents', [...documents, ...fileArray]);
    };

    const removeDocument = (index: number) => {
      const newRequiredDocs = requiredDocs.filter((_, i) => i !== index);
      const newDocuments = documents.filter((_, i) => i !== index);
      
      setValue('requiredDocs', newRequiredDocs);
      setValue('documents', newDocuments);
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-8"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Documents</h2>
          <p className="text-gray-600">Upload required property documents</p>
        </div>

        <div className="space-y-6">
          {/* Document Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Document Type</label>
            <select
              value={selectedDocType}
              onChange={(e) => setSelectedDocType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
            >
              <option value="">Choose document type...</option>
              {documentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* File Upload Area */}
          <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            selectedDocType 
              ? 'border-gray-300 hover:border-[#0056D2] cursor-pointer' 
              : 'border-gray-200 cursor-not-allowed opacity-50'
          }`}>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={(e) => handleFileUpload(e.target.files, selectedDocType)}
              className="hidden"
              id="document-upload"
              disabled={!selectedDocType}
            />
            <label 
              htmlFor="document-upload" 
              className={selectedDocType ? 'cursor-pointer' : 'cursor-not-allowed'}
            >
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <div className="text-lg font-medium text-gray-900 mb-2">
                {selectedDocType ? `Upload ${selectedDocType}` : 'Select document type first'}
              </div>
              <div className="text-gray-600">Click to browse files</div>
              <div className="text-sm text-gray-500 mt-2">
                PDF, DOC, DOCX, JPG, PNG files up to 10MB each
              </div>
            </label>
          </div>

          {/* Uploaded Documents */}
          {requiredDocs.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Uploaded Documents ({requiredDocs.length})
              </h3>
              <div className="space-y-3">
                {requiredDocs.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                    <div className="flex items-center">
                      <FileText className="w-8 h-8 text-[#0056D2] mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">{doc.file.name}</div>
                        <div className="text-sm text-gray-600">
                          {doc.type} • {(doc.file.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDocument(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Document Requirements */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Required Documents:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Property ownership documents (mandatory)</li>
              <li>• Building approvals and permits</li>
              <li>• Property tax receipts</li>
              <li>• NOC certificates (if applicable)</li>
              <li>• Floor plans or blueprints</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={nextStep}
            className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
          >
            Next: Review
          </button>
        </div>
      </motion.div>
    );
  };

  const ReviewStep = () => {
    const formData = watch();

    const onSubmit = async (data: ListingFormData) => {
      setIsSubmitting(true);
      try {
        console.log('Submitting:', data);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert('Property listed successfully!');
      } catch (error) {
        console.error('Submission error:', error);
        alert('Failed to submit listing. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit</h2>
          <p className="text-gray-600">Review your property details before submitting</p>
        </div>

        <div className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(0)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {formData.ownerName && <div><span className="font-medium text-gray-500">Name:</span> <span className="text-gray-900">{formData.ownerName}</span></div>}
              {formData.companyName && <div><span className="font-medium text-gray-500">Company:</span> <span className="text-gray-900">{formData.companyName}</span></div>}
              {formData.mobile && <div><span className="font-medium text-gray-500">Mobile:</span> <span className="text-gray-900">{formData.mobile}</span></div>}
              {formData.email && <div><span className="font-medium text-gray-500">Email:</span> <span className="text-gray-900">{formData.email}</span></div>}
            </div>
          </div>

          {/* Property Information */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Property Information</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(0)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              {formData.title && <div><span className="font-medium text-gray-500">Title:</span> <p className="text-gray-900">{formData.title}</p></div>}
              {formData.description && <div><span className="font-medium text-gray-500">Description:</span> <p className="text-gray-900">{formData.description}</p></div>}
              <div className="grid grid-cols-2 gap-4 text-sm">
                {formData.propertyType && <div><span className="font-medium text-gray-500">Property Type:</span> <span className="text-gray-900">{formData.propertyType}</span></div>}
                {formData.listingType && <div><span className="font-medium text-gray-500">Listing Type:</span> <span className="text-gray-900">{formData.listingType}</span></div>}
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Property Details</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {formData.builtUpArea && <div><span className="font-medium text-gray-500">Built-up Area:</span> <span className="text-gray-900">{formData.builtUpArea} sq ft</span></div>}
              {formData.carpetArea && <div><span className="font-medium text-gray-500">Carpet Area:</span> <span className="text-gray-900">{formData.carpetArea} sq ft</span></div>}
              {formData.plotArea && <div><span className="font-medium text-gray-500">Plot Area:</span> <span className="text-gray-900">{formData.plotArea} sq ft</span></div>}
              {formData.superArea && <div><span className="font-medium text-gray-500">Super Area:</span> <span className="text-gray-900">{formData.superArea} sq ft</span></div>}
              {formData.bedrooms && <div><span className="font-medium text-gray-500">Bedrooms:</span> <span className="text-gray-900">{formData.bedrooms}</span></div>}
              {formData.bathrooms && <div><span className="font-medium text-gray-500">Bathrooms:</span> <span className="text-gray-900">{formData.bathrooms}</span></div>}
              {formData.balconies && <div><span className="font-medium text-gray-500">Balconies:</span> <span className="text-gray-900">{formData.balconies}</span></div>}
              {formData.floorNumber && <div><span className="font-medium text-gray-500">Floor Number:</span> <span className="text-gray-900">{formData.floorNumber}</span></div>}
              {formData.totalFloors && <div><span className="font-medium text-gray-500">Total Floors:</span> <span className="text-gray-900">{formData.totalFloors}</span></div>}
              {formData.facing && <div><span className="font-medium text-gray-500">Facing:</span> <span className="text-gray-900">{formData.facing}</span></div>}
              {formData.furnishing && <div><span className="font-medium text-gray-500">Furnishing:</span> <span className="text-gray-900">{formData.furnishing}</span></div>}
              {formData.propertyAge && <div><span className="font-medium text-gray-500">Property Age:</span> <span className="text-gray-900">{formData.propertyAge}</span></div>}
              {formData.parking && <div><span className="font-medium text-gray-500">Parking:</span> <span className="text-gray-900">{formData.parking}</span></div>}
              {formData.garden !== undefined && <div><span className="font-medium text-gray-500">Garden:</span> <span className="text-gray-900">{formData.garden ? 'Yes' : 'No'}</span></div>}
            </div>
            {formData.leaseTerms && <div className="mt-3"><span className="font-medium text-gray-500">Lease Terms:</span> <p className="text-gray-900">{formData.leaseTerms}</p></div>}
            {formData.commonFacilities && <div className="mt-3"><span className="font-medium text-gray-500">Common Facilities:</span> <p className="text-gray-900">{formData.commonFacilities}</p></div>}
          </div>

          {/* Pricing Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Pricing Details</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {formData.salePrice && <div><span className="font-medium text-gray-500">Sale Price:</span> <span className="text-gray-900 text-lg font-bold">₹{formData.salePrice.toLocaleString()}</span></div>}
              {formData.monthlyRent && <div><span className="font-medium text-gray-500">Monthly Rent:</span> <span className="text-gray-900 text-lg font-bold">₹{formData.monthlyRent.toLocaleString()}/month</span></div>}
              {formData.securityDeposit && <div><span className="font-medium text-gray-500">Security Deposit:</span> <span className="text-gray-900">₹{formData.securityDeposit.toLocaleString()}</span></div>}
              {formData.startingBiddingPrice && <div><span className="font-medium text-gray-500">Starting Bid Price:</span> <span className="text-gray-900">₹{formData.startingBiddingPrice.toLocaleString()}</span></div>}
              {formData.reservePrice && <div><span className="font-medium text-gray-500">Reserve Price:</span> <span className="text-gray-900">₹{formData.reservePrice.toLocaleString()}</span></div>}
              {formData.pricePerSqFt && <div><span className="font-medium text-gray-500">Price per Sq.Ft:</span> <span className="text-gray-900">₹{formData.pricePerSqFt.toLocaleString()}</span></div>}
              {formData.possessionStatus && <div><span className="font-medium text-gray-500">Possession Status:</span> <span className="text-gray-900">{formData.possessionStatus}</span></div>}
              {formData.priceNegotiable !== undefined && <div><span className="font-medium text-gray-500">Price Negotiable:</span> <span className="text-gray-900">{formData.priceNegotiable ? 'Yes' : 'No'}</span></div>}
              {formData.loanAvailability !== undefined && <div><span className="font-medium text-gray-500">Loan Available:</span> <span className="text-gray-900">{formData.loanAvailability ? 'Yes' : 'No'}</span></div>}
            </div>
          </div>

          {/* Location Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Location Details</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="space-y-3">
              {formData.address && <div><span className="font-medium text-gray-500">Address:</span> <p className="text-gray-900">{formData.address}</p></div>}
              <div className="grid grid-cols-2 gap-4 text-sm">
                {formData.city && <div><span className="font-medium text-gray-500">City:</span> <span className="text-gray-900">{formData.city}</span></div>}
                {formData.locality && <div><span className="font-medium text-gray-500">Locality:</span> <span className="text-gray-900">{formData.locality}</span></div>}
                {formData.pincode && <div><span className="font-medium text-gray-500">Pincode:</span> <span className="text-gray-900">{formData.pincode}</span></div>}
                {formData.landmark && <div><span className="font-medium text-gray-500">Landmark:</span> <span className="text-gray-900">{formData.landmark}</span></div>}
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Documents</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div>
              {formData.requiredDocs && formData.requiredDocs.length > 0 ? (
                <div className="space-y-2">
                  {formData.requiredDocs.map((doc, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded border">
                      <FileText className="w-5 h-5 text-[#0056D2] mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">{doc.file.name}</div>
                        <div className="text-sm text-gray-600">{doc.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No documents uploaded</p>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            className="px-8 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Listing'}
          </button>
        </div>
      </motion.div>
    );
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0: return <Page1BasicInfo />;
      case 1: return <Page2DetailsPrice />;
      case 2: return <Page3LocationMedia />;
      case 3: return <Page4Documents />;
      case 4: return <ReviewStep />;
      default: return <Page1BasicInfo />;
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <button
                onClick={() => window.history.back()}
                className="mr-4 p-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-3xl font-bold text-gray-900">List Your Property</h1>
            </div>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    index <= currentStep 
                      ? 'bg-[#0056D2] border-[#0056D2] text-white' 
                      : 'border-gray-300 text-gray-500'
                  }`}>
                    {index < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    index <= currentStep ? 'text-[#0056D2]' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`mx-4 h-0.5 w-16 ${
                      index < currentStep ? 'bg-[#0056D2]' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-lg shadow-sm p-8">
            <AnimatePresence mode="wait">
              {renderCurrentStep()}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </FormProvider>
  );
};