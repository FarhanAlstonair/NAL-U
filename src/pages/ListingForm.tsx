import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Edit, FileText, Image as ImageIcon, Video, Globe, Maximize2 } from 'lucide-react';
import { api } from '../components/seller-dashboard/src/utils/api';
import { useToast } from '../hooks/useToast';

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
  auctionStartTime?: string;
  auctionEndDate?: string;
  auctionEndTime?: string;
  timezone?: string;
  urgentSaleStartDate?: string;
  urgentSaleStartTime?: string;
  urgentSaleEndDate?: string;
  urgentSaleEndTime?: string;
  actualPrice?: number;
  depositRequirement?: number;
  bidderRegistrationFee?: number;
  auctionEligibility?: string;
  
  // Location
  city: string;
  locality: string;
  address: string;
  landmark?: string;
  pincode?: string;
  coordinates?: { lat: number; lng: number };
  latitude?: number;
  longitude?: number;
  nearbyPlaces?: string[];
  
  // Amenities & Features
  amenities: string[];
  features: string[];
  
  // Property Highlights
  highlights: string[];
  
  // Media
  images: File[];
  videos: File[];
  activeMediaTab?: string;
  housePlan?: File | null;
  threeDPlan?: File | null;
  threeSixtyView?: File | null;
  acceptTerms?: boolean;
  enableAlerts?: boolean;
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
  const toast = useToast();
  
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-700">*</span></label>
              <input
                type="text"
                {...register('ownerName', validation.required('Name is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter your full name"
              />
              {errors.ownerName && <p className="mt-1 text-sm text-red-700">{errors.ownerName.message}</p>}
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number <span className="text-red-700">*</span></label>
              <input
                type="tel"
                {...register('mobile', validation.required('Mobile number is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter mobile number"
              />
              {errors.mobile && <p className="mt-1 text-sm text-red-700">{errors.mobile.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-red-700">*</span></label>
              <input
                type="email"
                {...register('email', validation.required('Email is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="Enter email address"
              />
              {errors.email && <p className="mt-1 text-sm text-red-700">{errors.email.message}</p>}
            </div>
          </div>
        </div>

        {/* Property Title */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Title</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Title <span className="text-red-700">*</span></label>
            <input
              type="text"
              {...register('title', validation.required('Property title is required'))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              placeholder="e.g., Luxury 3BHK Apartment with Sea View"
            />
            {errors.title && <p className="mt-1 text-sm text-red-700">{errors.title.message}</p>}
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
                className={`py-2 px-4 border rounded-lg text-center transition-all ${
                  selectedListingType === type.value
                    ? 'border-[#0056D2] bg-[#0056D2] text-white'
                    : 'border-gray-300 hover:border-[#0056D2] text-gray-900'
                }`}
              >
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
          {errors.listingType && <p className="mt-2 text-sm text-red-700">{errors.listingType.message}</p>}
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
                className={`py-2 px-4 border rounded-lg text-center transition-all ${
                  selectedPropertyType === type.value
                    ? 'border-[#0056D2] bg-[#0056D2] text-white'
                    : 'border-gray-300 hover:border-[#0056D2] text-gray-900'
                }`}
              >
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
          {errors.propertyType && <p className="mt-2 text-sm text-red-700">{errors.propertyType.message}</p>}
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
                {errors.builtUpArea && <p className="mt-1 text-sm text-red-700">{errors.builtUpArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carpet Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('carpetArea', validation.required('Carpet area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter carpet area"
                />
                {errors.carpetArea && <p className="mt-1 text-sm text-red-700">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms <span className="text-red-600">*</span></label>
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
                {errors.bedrooms && <p className="mt-1 text-sm text-red-700">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms <span className="text-red-600">*</span></label>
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
                {errors.bathrooms && <p className="mt-1 text-sm text-red-700">{errors.bathrooms.message}</p>}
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
                {errors.plotArea && <p className="mt-1 text-sm text-red-700">{errors.plotArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Built-up Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('builtUpArea', validation.required('Built-up area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter built-up area"
                />
                {errors.builtUpArea && <p className="mt-1 text-sm text-red-700">{errors.builtUpArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms <span className="text-red-600">*</span></label>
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
                {errors.bedrooms && <p className="mt-1 text-sm text-red-700">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms <span className="text-red-600">*</span></label>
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
                {errors.bathrooms && <p className="mt-1 text-sm text-red-700">{errors.bathrooms.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Highlights</label>
                <input
                  type="text"
                  placeholder="Type property highlight and press Enter"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const value = e.currentTarget.value.trim();
                      if (value) {
                        const currentHighlights = watch('highlights') || [];
                        if (!currentHighlights.includes(value)) {
                          setValue('highlights', [...currentHighlights, value]);
                        }
                        e.currentTarget.value = '';
                      }
                    }
                  }}
                  onBlur={(e) => {
                    const value = e.target.value.trim();
                    if (value) {
                      const currentHighlights = watch('highlights') || [];
                      if (!currentHighlights.includes(value)) {
                        setValue('highlights', [...currentHighlights, value]);
                      }
                      e.target.value = '';
                    }
                  }}
                />
                <p className="mt-1 text-xs text-gray-500">e.g., Prime Location, Sea View, Newly Renovated, Gated Community</p>
                
                {/* Selected Highlights Display */}
                <div className={`transition-all duration-300 overflow-hidden mt-3 ${
                  watch('highlights')?.length > 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border">
                    {watch('highlights')?.map((highlight, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#0056D2] text-white text-sm rounded-full"
                      >
                        {highlight}
                        <button
                          type="button"
                          onClick={() => {
                            const currentHighlights = watch('highlights') || [];
                            setValue('highlights', currentHighlights.filter(h => h !== highlight));
                          }}
                          className="ml-1 text-white hover:text-gray-200"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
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
                {errors.carpetArea && <p className="mt-1 text-sm text-red-700">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Super Area (sq ft) *</label>
                <input
                  type="number"
                  {...register('superArea', validation.required('Super area is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter super area"
                />
                {errors.superArea && <p className="mt-1 text-sm text-red-700">{errors.superArea.message}</p>}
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Highlights</label>
                <input
                  type="text"
                  placeholder="Type property highlight and press Enter"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const value = e.currentTarget.value.trim();
                      if (value) {
                        const currentHighlights = watch('highlights') || [];
                        if (!currentHighlights.includes(value)) {
                          setValue('highlights', [...currentHighlights, value]);
                        }
                        e.currentTarget.value = '';
                      }
                    }
                  }}
                  onBlur={(e) => {
                    const value = e.target.value.trim();
                    if (value) {
                      const currentHighlights = watch('highlights') || [];
                      if (!currentHighlights.includes(value)) {
                        setValue('highlights', [...currentHighlights, value]);
                      }
                      e.target.value = '';
                    }
                  }}
                />
                <p className="mt-1 text-xs text-gray-500">e.g., Prime Location, Modern Amenities, Business Hub</p>
                
                {/* Selected Highlights Display */}
                <div className={`transition-all duration-300 overflow-hidden mt-3 ${
                  watch('highlights')?.length > 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border">
                    {watch('highlights')?.map((highlight, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#0056D2] text-white text-sm rounded-full"
                      >
                        {highlight}
                        <button
                          type="button"
                          onClick={() => {
                            const currentHighlights = watch('highlights') || [];
                            setValue('highlights', currentHighlights.filter(h => h !== highlight));
                          }}
                          className="ml-1 text-white hover:text-gray-200"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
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
                {errors.carpetArea && <p className="mt-1 text-sm text-red-700">{errors.carpetArea.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms <span className="text-red-600">*</span></label>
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
                {errors.bedrooms && <p className="mt-1 text-sm text-red-700">{errors.bedrooms.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms <span className="text-red-600">*</span></label>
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
                {errors.bathrooms && <p className="mt-1 text-sm text-red-700">{errors.bathrooms.message}</p>}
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
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sale Price (₹) <span className="text-red-600">*</span></label>
                <input
                  type="number"
                  {...register('salePrice', validation.required('Sale price is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter sale price"
                />
                {errors.salePrice && <p className="mt-1 text-sm text-red-700">{errors.salePrice.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Possession Status <span className="text-red-600">*</span></label>
                <select
                  {...register('possessionStatus', validation.required('Possession status is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                >
                  <option value="">Select possession status</option>
                  <option value="ready-to-move">Ready to Move</option>
                  <option value="under-construction">Under Construction</option>
                  <option value="new-launch">New Launch</option>
                </select>
                {errors.possessionStatus && <p className="mt-1 text-sm text-red-700">{errors.possessionStatus.message}</p>}
              </div>
            </div>
          );

        case 'urgent-sale':
          return (
            <div className="space-y-6">
              {/* Urgent Sale Timeline */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Urgent Sale Timeline</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale Start Date <span className="text-red-600">*</span></label>
                    <input
                      type="date"
                      {...register('urgentSaleStartDate', validation.required('Sale start date is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.urgentSaleStartDate && <p className="mt-1 text-sm text-red-700">{errors.urgentSaleStartDate.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale Start Time <span className="text-red-600">*</span></label>
                    <input
                      type="time"
                      {...register('urgentSaleStartTime', validation.required('Sale start time is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.urgentSaleStartTime && <p className="mt-1 text-sm text-red-700">{errors.urgentSaleStartTime.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale End Date <span className="text-red-600">*</span></label>
                    <input
                      type="date"
                      {...register('urgentSaleEndDate', validation.required('Sale end date is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.urgentSaleEndDate && <p className="mt-1 text-sm text-red-700">{errors.urgentSaleEndDate.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sale End Time <span className="text-red-600">*</span></label>
                    <input
                      type="time"
                      {...register('urgentSaleEndTime', validation.required('Sale end time is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.urgentSaleEndTime && <p className="mt-1 text-sm text-red-700">{errors.urgentSaleEndTime.message}</p>}
                  </div>
                </div>
              </div>

              {/* Pricing Details */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Pricing Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Market Value Price (₹) <span className="text-red-600">*</span></label>
                    <input
                      type="number"
                      {...register('actualPrice', validation.required('Market value price is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="Enter market value"
                    />
                    {errors.actualPrice && <p className="mt-1 text-sm text-red-700">{errors.actualPrice.message}</p>}
                    <p className="mt-1 text-xs text-gray-500">Current market rate for similar properties</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Urgent Sale Price (₹) <span className="text-red-600">*</span></label>
                    <input
                      type="number"
                      {...register('salePrice', validation.required('Urgent sale price is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="Enter your urgent sale price"
                    />
                    {errors.salePrice && <p className="mt-1 text-sm text-red-700">{errors.salePrice.message}</p>}
                    <p className="mt-1 text-xs text-gray-500">Your discounted price for quick sale</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Possession Status <span className="text-red-600">*</span></label>
                    <select
                      {...register('possessionStatus', validation.required('Possession status is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    >
                      <option value="">Select possession status</option>
                      <option value="ready-to-move">Ready to Move</option>
                      <option value="under-construction">Under Construction</option>
                      <option value="new-launch">New Launch</option>
                    </select>
                    {errors.possessionStatus && <p className="mt-1 text-sm text-red-700">{errors.possessionStatus.message}</p>}
                  </div>
                </div>
              </div>
            </div>
          );

        case 'rent':
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Rent (₹) <span className="text-red-600">*</span></label>
                <input
                  type="number"
                  {...register('monthlyRent', validation.required('Monthly rent is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter monthly rent"
                />
                {errors.monthlyRent && <p className="mt-1 text-sm text-red-700">{errors.monthlyRent.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Security Deposit (₹) <span className="text-red-600">*</span></label>
                <input
                  type="number"
                  {...register('securityDeposit', validation.required('Security deposit is required'))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="Enter security deposit"
                />
                {errors.securityDeposit && <p className="mt-1 text-sm text-red-700">{errors.securityDeposit.message}</p>}
              </div>
            </div>
          );

        case 'bidding':
          return (
            <div className="space-y-6">
              {/* Auction Schedule */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Auction Schedule</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auction Start Date <span className="text-red-600">*</span></label>
                    <input
                      type="date"
                      {...register('auctionStartDate', validation.required('Auction start date is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.auctionStartDate && <p className="mt-1 text-sm text-red-700">{errors.auctionStartDate.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auction Start Time <span className="text-red-600">*</span></label>
                    <input
                      type="time"
                      {...register('auctionStartTime', validation.required('Auction start time is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.auctionStartTime && <p className="mt-1 text-sm text-red-700">{errors.auctionStartTime.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auction End Date <span className="text-red-600">*</span></label>
                    <input
                      type="date"
                      {...register('auctionEndDate', validation.required('Auction end date is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.auctionEndDate && <p className="mt-1 text-sm text-red-700">{errors.auctionEndDate.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auction End Time <span className="text-red-600">*</span></label>
                    <input
                      type="time"
                      {...register('auctionEndTime', validation.required('Auction end time is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    />
                    {errors.auctionEndTime && <p className="mt-1 text-sm text-red-700">{errors.auctionEndTime.message}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Timezone <span className="text-red-600">*</span></label>
                    <select
                      {...register('timezone', validation.required('Timezone is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    >
                      <option value="">Select Timezone</option>
                      <option value="Asia/Kolkata">IST (Indian Standard Time)</option>
                      <option value="America/New_York">EST (Eastern Standard Time)</option>
                      <option value="America/Los_Angeles">PST (Pacific Standard Time)</option>
                      <option value="Europe/London">GMT (Greenwich Mean Time)</option>
                      <option value="Asia/Dubai">GST (Gulf Standard Time)</option>
                      <option value="Asia/Singapore">SGT (Singapore Time)</option>
                    </select>
                    {errors.timezone && <p className="mt-1 text-sm text-red-700">{errors.timezone.message}</p>}
                  </div>
                </div>
              </div>

              {/* Bidding Parameters */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Bidding Parameters</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Starting Bid Amount (₹) <span className="text-red-600">*</span></label>
                    <input
                      type="number"
                      {...register('startingBiddingPrice', validation.required('Starting bid amount is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="Enter opening bid amount"
                    />
                    {errors.startingBiddingPrice && <p className="mt-1 text-sm text-red-700">{errors.startingBiddingPrice.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bid Increment Amount (₹) <span className="text-red-600">*</span></label>
                    <input
                      type="number"
                      {...register('minimumIncrement', validation.required('Bid increment amount is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="e.g., 10000"
                    />
                    {errors.minimumIncrement && <p className="mt-1 text-sm text-red-700">{errors.minimumIncrement.message}</p>}
                    <p className="mt-1 text-xs text-gray-500">Amount added when bidders click the + button</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reserve Price (₹) <span className="text-red-600">*</span></label>
                    <input
                      type="number"
                      {...register('reservePrice', validation.required('Reserve price is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="Minimum acceptable price"
                    />
                    {errors.reservePrice && <p className="mt-1 text-sm text-red-700">{errors.reservePrice.message}</p>}
                    <p className="mt-1 text-xs text-gray-500">Confidential minimum price for sale</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bidder Registration Fee (₹)</label>
                    <input
                      type="number"
                      {...register('bidderRegistrationFee')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                      placeholder="Optional registration fee"
                    />
                    <p className="mt-1 text-xs text-gray-500">Fee required to participate in auction</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auction Eligibility <span className="text-red-600">*</span></label>
                    <select
                      {...register('auctionEligibility', validation.required('Auction eligibility is required'))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                    >
                      <option value="">Select Eligibility Criteria</option>
                      <option value="open-to-all">Open to All Qualified Bidders</option>
                      <option value="experienced-bidders-only">Experienced Auction Participants Only</option>
                      <option value="premium-buyers-only">Premium Buyers Only</option>
                    </select>
                    {errors.auctionEligibility && <p className="mt-1 text-sm text-red-700">{errors.auctionEligibility.message}</p>}
                    <p className="mt-1 text-xs text-gray-500">Define who can participate in this property auction</p>
                  </div>
                </div>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Facing <span className="text-red-600">*</span></label>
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
              {errors.facing && <p className="mt-1 text-sm text-red-700">{errors.facing.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Furnishing <span className="text-red-600">*</span></label>
              <select
                {...register('furnishing', validation.required('Furnishing status is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select furnishing</option>
                <option value="fully-furnished">Fully Furnished</option>
                <option value="semi-furnished">Semi Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
              {errors.furnishing && <p className="mt-1 text-sm text-red-700">{errors.furnishing.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Age <span className="text-red-600">*</span></label>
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
              {errors.propertyAge && <p className="mt-1 text-sm text-red-700">{errors.propertyAge.message}</p>}
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h3>
          <div className="space-y-4">
            {/* Pre-defined Amenities */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Select Amenities</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Swimming Pool', 'Gym', 'Parking', 'Security', 'Elevator', 'Garden'].map((amenity) => (
                  <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={watch('amenities')?.includes(amenity) || false}
                      onChange={(e) => {
                        const currentAmenities = watch('amenities') || [];
                        if (e.target.checked) {
                          setValue('amenities', [...currentAmenities, amenity]);
                        } else {
                          setValue('amenities', currentAmenities.filter(a => a !== amenity));
                        }
                      }}
                      className="w-4 h-4 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2]"
                    />
                    <span className="text-sm text-gray-700">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Custom Amenity Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Add Custom Amenity</label>
              <input
                type="text"
                placeholder="Type amenity and press Enter"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const value = e.currentTarget.value.trim();
                    if (value) {
                      const currentAmenities = watch('amenities') || [];
                      if (!currentAmenities.includes(value)) {
                        setValue('amenities', [...currentAmenities, value]);
                      }
                      e.currentTarget.value = '';
                    }
                  }
                }}
                onBlur={(e) => {
                  const value = e.target.value.trim();
                  if (value) {
                    const currentAmenities = watch('amenities') || [];
                    if (!currentAmenities.includes(value)) {
                      setValue('amenities', [...currentAmenities, value]);
                    }
                    e.target.value = '';
                  }
                }}
              />
            </div>

            {/* Selected Amenities Display */}
            <div className={`transition-all duration-300 overflow-hidden ${
              watch('amenities')?.length > 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <label className="block text-sm font-medium text-gray-700 mb-2">Selected Amenities</label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border">
                {watch('amenities')?.map((amenity, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-[#0056D2] text-white text-sm rounded-full"
                  >
                    {amenity}
                    <button
                      type="button"
                      onClick={() => {
                        const currentAmenities = watch('amenities') || [];
                        setValue('amenities', currentAmenities.filter(a => a !== amenity));
                      }}
                      className="ml-1 text-white hover:text-gray-200"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Address <span className="text-red-600">*</span></label>
            <textarea
              {...register('address', validation.required('Address is required'))}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              placeholder="Enter complete property address"
            />
            {errors.address && <p className="mt-1 text-sm text-red-700">{errors.address.message}</p>}
          </div>

          {/* City and Locality */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City <span className="text-red-600">*</span></label>
              <select
                {...register('city', validation.required('City is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
              >
                <option value="">Select City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.city && <p className="mt-1 text-sm text-red-700">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Locality <span className="text-red-600">*</span></label>
              <input
                type="text"
                {...register('locality', validation.required('Locality is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="e.g., Koramangala"
              />
              {errors.locality && <p className="mt-1 text-sm text-red-700">{errors.locality.message}</p>}
            </div>
          </div>

          {/* Pincode and Landmark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pincode <span className="text-red-600">*</span></label>
              <input
                type="text"
                {...register('pincode', validation.required('Pincode is required'))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                placeholder="e.g., 560001"
              />
              {errors.pincode && <p className="mt-1 text-sm text-red-700">{errors.pincode.message}</p>}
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

          {/* Coordinates */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Coordinates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Latitude</label>
                <input
                  type="number"
                  step="any"
                  {...register('latitude')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="e.g., 12.9716"
                />
                <p className="mt-1 text-xs text-gray-500">Decimal degrees format</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Longitude</label>
                <input
                  type="number"
                  step="any"
                  {...register('longitude')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  placeholder="e.g., 77.5946"
                />
                <p className="mt-1 text-xs text-gray-500">Decimal degrees format</p>
              </div>
            </div>
          </div>

          {/* Nearby Places */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Nearby Places</h3>
            <div className="space-y-4">
              {/* Pre-defined Places */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Nearby Places</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Hospital', 'School', 'Shopping Mall', 'Metro Station', 'Airport', 'Bus Stop'].map((place) => (
                    <label key={place} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={watch('nearbyPlaces')?.includes(place) || false}
                        onChange={(e) => {
                          const currentPlaces = watch('nearbyPlaces') || [];
                          if (e.target.checked) {
                            setValue('nearbyPlaces', [...currentPlaces, place]);
                          } else {
                            setValue('nearbyPlaces', currentPlaces.filter(p => p !== place));
                          }
                        }}
                        className="w-4 h-4 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2]"
                      />
                      <span className="text-sm text-gray-700">{place}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Custom Place Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Custom Nearby Place</label>
                <input
                  type="text"
                  placeholder="Type nearby place and press Enter"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const value = e.currentTarget.value.trim();
                      if (value) {
                        const currentPlaces = watch('nearbyPlaces') || [];
                        if (!currentPlaces.includes(value)) {
                          setValue('nearbyPlaces', [...currentPlaces, value]);
                        }
                        e.currentTarget.value = '';
                      }
                    }
                  }}
                  onBlur={(e) => {
                    const value = e.target.value.trim();
                    if (value) {
                      const currentPlaces = watch('nearbyPlaces') || [];
                      if (!currentPlaces.includes(value)) {
                        setValue('nearbyPlaces', [...currentPlaces, value]);
                      }
                      e.target.value = '';
                    }
                  }}
                />
              </div>

              {/* Selected Places Display */}
              <div className={`transition-all duration-300 overflow-hidden ${(watch('nearbyPlaces')?.length || 0) > 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Selected Nearby Places</label>
                <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border">
                  {(watch('nearbyPlaces') || []).map((place, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-[#0056D2] text-white text-sm rounded-full"
                    >
                      {place}
                      <button
                        type="button"
                        onClick={() => {
                          const currentPlaces = watch('nearbyPlaces') || [];
                          setValue('nearbyPlaces', currentPlaces.filter(p => p !== place));
                        }}
                        className="ml-1 text-white hover:text-gray-200"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Media Section */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Media</h3>
            <div className="space-y-6">
              {/* Images Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Images <span className="text-red-600">*</span></label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0056D2] transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files) {
                        const currentImages = watch('images') || [];
                        setValue('images', [...currentImages, ...Array.from(e.target.files)]);
                      }
                    }}
                    className="hidden"
                    id="images-upload"
                  />
                  <label htmlFor="images-upload" className="cursor-pointer">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <div className="text-lg font-medium text-gray-900 mb-2">Upload Property Images</div>
                    <div className="text-gray-600">Click to browse or drag and drop</div>
                    <div className="text-sm text-gray-500 mt-2">JPG, PNG files up to 10MB each</div>
                  </label>
                </div>
                {/* Image Previews */}
                {watch('images')?.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    {watch('images')?.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Property ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const currentImages = watch('images') || [];
                            setValue('images', currentImages.filter((_, i) => i !== index));
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Videos Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Videos</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0056D2] transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="video/*"
                    onChange={(e) => {
                      if (e.target.files) {
                        const currentVideos = watch('videos') || [];
                        setValue('videos', [...currentVideos, ...Array.from(e.target.files)]);
                      }
                    }}
                    className="hidden"
                    id="videos-upload"
                  />
                  <label htmlFor="videos-upload" className="cursor-pointer">
                    <Video className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <div className="text-lg font-medium text-gray-900 mb-2">Upload Property Videos</div>
                    <div className="text-gray-600">Showcase your property with videos</div>
                    <div className="text-sm text-gray-500 mt-2">MP4, MOV files up to 50MB each</div>
                  </label>
                </div>
                {/* Video Previews */}
                {watch('videos')?.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {watch('videos')?.map((video, index) => (
                      <div key={index} className="relative group bg-gray-900 rounded-lg overflow-hidden">
                        <video
                          src={URL.createObjectURL(video)}
                          className="w-full h-32 object-cover"
                          controls
                        />
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                          {video.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const currentVideos = watch('videos') || [];
                            setValue('videos', currentVideos.filter((_, i) => i !== index));
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Tabbed Plans Section */}
              <div>
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex space-x-8">
                    {['House Plan', '3D Plan', '360 View'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setValue('activeMediaTab', tab)}
                        className={`py-2 px-1 border-b-2 font-medium text-sm ${
                          (watch('activeMediaTab') || 'House Plan') === tab
                            ? 'border-[#0056D2] text-[#0056D2]'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="mt-6">
                  {/* House Plan Tab */}
                  {(watch('activeMediaTab') || 'House Plan') === 'House Plan' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Floor Plans & Blueprints</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0056D2] transition-colors">
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setValue('housePlan', e.target.files[0]);
                            }
                          }}
                          className="hidden"
                          id="house-plan-upload"
                        />
                        <label htmlFor="house-plan-upload" className="cursor-pointer">
                          <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <div className="text-lg font-medium text-gray-900 mb-2">Upload Floor Plan</div>
                          <div className="text-gray-600">Property layout and blueprints</div>
                          <div className="text-sm text-gray-500 mt-2">PDF, JPG, PNG files up to 10MB</div>
                        </label>
                      </div>
                      {watch('housePlan') && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{watch('housePlan')?.name}</span>
                            <button
                              type="button"
                              onClick={() => setValue('housePlan', null)}
                              className="text-red-700 hover:text-red-800"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 3D Plan Tab */}
                  {watch('activeMediaTab') === '3D Plan' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">3D Architectural Plans</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0056D2] transition-colors">
                        <input
                          type="file"
                          accept="image/*,.pdf,.dwg"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setValue('threeDPlan', e.target.files[0]);
                            }
                          }}
                          className="hidden"
                          id="3d-plan-upload"
                        />
                        <label htmlFor="3d-plan-upload" className="cursor-pointer">
                          <Maximize2 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <div className="text-lg font-medium text-gray-900 mb-2">Upload 3D Plan</div>
                          <div className="text-gray-600">3D architectural drawings</div>
                          <div className="text-sm text-gray-500 mt-2">PDF, JPG, PNG, DWG files up to 15MB</div>
                        </label>
                      </div>
                      {watch('threeDPlan') && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{watch('threeDPlan')?.name}</span>
                            <button
                              type="button"
                              onClick={() => setValue('threeDPlan', null)}
                              className="text-red-700 hover:text-red-800"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 360 View Tab */}
                  {watch('activeMediaTab') === '360 View' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">360° Virtual Tour</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0056D2] transition-colors">
                        <input
                          type="file"
                          accept="image/*,video/*"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setValue('threeSixtyView', e.target.files[0]);
                            }
                          }}
                          className="hidden"
                          id="360-view-upload"
                        />
                        <label htmlFor="360-view-upload" className="cursor-pointer">
                          <Globe className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <div className="text-lg font-medium text-gray-900 mb-2">Upload 360° View</div>
                          <div className="text-gray-600">Immersive virtual property tour</div>
                          <div className="text-sm text-gray-500 mt-2">360° images or videos up to 25MB</div>
                        </label>
                      </div>
                      {watch('threeSixtyView') && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{watch('threeSixtyView')?.name}</span>
                            <button
                              type="button"
                              onClick={() => setValue('threeSixtyView', null)}
                              className="text-red-700 hover:text-red-800"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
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
                      className="text-red-700 hover:text-red-800 p-1"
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
        console.log('Form data received:', data);
        
        // Validate required fields
        if (!data.title || !data.address || !data.city || !data.pincode) {
          throw new Error('Please fill in all required fields (Title, Address, City, Pincode)');
        }
        
        if (!data.listingType || !data.propertyType) {
          throw new Error('Please select listing type and property type');
        }
        
        if (!data.facing || !data.furnishing || !data.propertyAge) {
          throw new Error('Please fill in property details (Facing, Furnishing, Property Age)');
        }
        
        // Map form data to backend model
        const listingData = {
          title: data.title.trim(),
          description: data.description?.trim() || '',
          listingType: data.listingType,
          propertyType: data.propertyType,
          address: data.address.trim(),
          city: data.city,
          locality: data.locality?.trim() || '',
          landmark: data.landmark?.trim() || '',
          pincode: data.pincode.trim(),
          builtUpArea: data.builtUpArea ? parseInt(data.builtUpArea.toString()) : null,
          carpetArea: data.carpetArea ? parseInt(data.carpetArea.toString()) : null,
          bedrooms: data.bedrooms ? parseInt(data.bedrooms.toString()) : null,
          bathrooms: data.bathrooms ? parseInt(data.bathrooms.toString()) : null,
          facing: data.facing,
          furnishing: data.furnishing,
          propertyAge: data.propertyAge,
          salePrice: data.salePrice ? parseFloat(data.salePrice.toString()) : null,
          monthlyRent: data.monthlyRent ? parseFloat(data.monthlyRent.toString()) : null,
          securityDeposit: data.securityDeposit ? parseFloat(data.securityDeposit.toString()) : null,
          possessionStatus: data.possessionStatus || '',
          amenities: data.amenities || [],
          nearbyPlaces: data.nearbyPlaces || [],
          latitude: data.latitude ? parseFloat(data.latitude.toString()) : null,
          longitude: data.longitude ? parseFloat(data.longitude.toString()) : null,
          images: data.images || [],
          videos: data.videos || [],
          requiredDocs: data.requiredDocs || [],
          virtualTourUrl: data.virtualTours && data.virtualTours.length > 0 ? data.virtualTours[0] : null,
          // Bidding fields
          startingBiddingPrice: data.startingBiddingPrice ? parseFloat(data.startingBiddingPrice.toString()) : null,
          minimumIncrement: data.minimumIncrement ? parseFloat(data.minimumIncrement.toString()) : null,
          reservePrice: data.reservePrice ? parseFloat(data.reservePrice.toString()) : null,
          bidderRegistrationFee: data.bidderRegistrationFee ? parseFloat(data.bidderRegistrationFee.toString()) : null,
          auctionEligibility: data.auctionEligibility || '',
          auctionStartDate: data.auctionStartDate || null,
          auctionStartTime: data.auctionStartTime || null,
          auctionEndDate: data.auctionEndDate || null,
          auctionEndTime: data.auctionEndTime || null,
          timezone: data.timezone || ''
        };
        
        console.log('Mapped listing data:', listingData);

        // Use the existing API method
        const result = await api.createProperty(listingData);
        console.log('Property created successfully:', result);
        
        if (result && result.id) {
          // Show success message
          toast.success('Property listed successfully!');
          
          // Dispatch event to refresh property list
          window.dispatchEvent(new CustomEvent('propertyAdded', { detail: result }));
          
          // Navigate back to properties page
          setTimeout(() => {
            window.location.href = '/seller/dashboard/properties';
          }, 1000);
        } else {
          throw new Error('Failed to create property');
        }
      } catch (error: any) {
        console.error('Submission error:', error);
        const errorMessage = error.message || 'Failed to submit listing. Please try again.';
        toast.error(errorMessage);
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

          {/* Amenities */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Amenities</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div>
              {formData.amenities && formData.amenities.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.amenities.map((amenity, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No amenities selected</p>
              )}
            </div>
          </div>

          {/* Property Highlights */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Property Highlights</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div>
              {formData.highlights && formData.highlights.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.highlights.map((highlight, index) => (
                    <span key={index} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {highlight}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No highlights added</p>
              )}
            </div>
          </div>

          {/* Coordinates */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Property Coordinates</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {formData.latitude && <div><span className="font-medium text-gray-500">Latitude:</span> <span className="text-gray-900">{formData.latitude}</span></div>}
              {formData.longitude && <div><span className="font-medium text-gray-500">Longitude:</span> <span className="text-gray-900">{formData.longitude}</span></div>}
              {!formData.latitude && !formData.longitude && <p className="text-gray-500 italic col-span-2">No coordinates provided</p>}
            </div>
          </div>

          {/* Nearby Places */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Nearby Places</h3>
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="text-[#0056D2] hover:text-[#0056D2]/80 flex items-center text-sm"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
            </div>
            <div>
              {formData.nearbyPlaces && formData.nearbyPlaces.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.nearbyPlaces.map((place, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      {place}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No nearby places selected</p>
              )}
            </div>
          </div>

          {/* Media */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Media</h3>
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
              <div><span className="font-medium text-gray-500">Images:</span> <span className="text-gray-900">{formData.images?.length || 0} uploaded</span></div>
              <div><span className="font-medium text-gray-500">Videos:</span> <span className="text-gray-900">{formData.videos?.length || 0} uploaded</span></div>
              <div><span className="font-medium text-gray-500">House Plan:</span> <span className="text-gray-900">{formData.housePlan ? 'Uploaded' : 'Not uploaded'}</span></div>
              <div><span className="font-medium text-gray-500">3D Plan:</span> <span className="text-gray-900">{formData.threeDPlan ? 'Uploaded' : 'Not uploaded'}</span></div>
              <div><span className="font-medium text-gray-500">360° View:</span> <span className="text-gray-900">{formData.threeSixtyView ? 'Uploaded' : 'Not uploaded'}</span></div>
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

          {/* Terms and Conditions */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Agreement & Notifications</h3>
            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('acceptTerms', validation.required('Please accept terms and conditions'))}
                  className="w-5 h-5 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2] mt-0.5"
                />
                <div>
                  <span className="text-sm font-medium text-gray-900">I accept the Terms and Conditions *</span>
                  <p className="text-xs text-gray-600 mt-1">
                    By checking this box, I agree to NAL India's terms of service, privacy policy, and property listing guidelines.
                  </p>
                </div>
              </label>
              {errors.acceptTerms && <p className="text-sm text-red-700">{errors.acceptTerms.message}</p>}
              
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('enableAlerts')}
                  className="w-5 h-5 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2] mt-0.5"
                />
                <div>
                  <span className="text-sm font-medium text-gray-900">Enable Property Alerts</span>
                  <p className="text-xs text-gray-600 mt-1">
                    Receive notifications about inquiries, views, and updates related to your property listing.
                  </p>
                </div>
              </label>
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
            <div className="mb-4">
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
