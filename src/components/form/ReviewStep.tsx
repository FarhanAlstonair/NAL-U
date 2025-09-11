import React from 'react';
import { useFormContext } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Edit, MapPin, FileText, Image, Video, CheckCircle } from 'lucide-react';
import { ListingFormData, FormStepProps } from '../../types/listing';
import { fileUtils } from '../../utils/fileUtils';
import { useListingContext } from '../../context/ListingContext';
import { api } from '../../utils/api';

export const ReviewStep: React.FC<FormStepProps> = ({ onNext, onPrev, isFirst, isLast }) => {
  const { watch, handleSubmit } = useFormContext<ListingFormData>();
  const { setCurrentStep, isSubmitting, setIsSubmitting, showToast } = useListingContext();
  
  const formData = watch();

  const onSubmit = async (data: ListingFormData) => {
    try {
      setIsSubmitting(true);
      
      const result = await api.submitListing(data);
      
      if (result.success) {
        showToast('Property listed successfully!', 'success');
        api.clearDraft();
        setTimeout(() => {
          window.location.href = '/properties';
        }, 1500);
      } else {
        showToast('Failed to submit listing. Please try again.', 'error');
      }
      
    } catch (error) {
      console.error('Submission error:', error);
      showToast('Failed to submit listing. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const editStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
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
        {/* Basic Information */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
            <button
              type="button"
              onClick={() => editStep(0)}
              className="text-[#2B256D] hover:text-[#1f1a5a] flex items-center text-sm"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-500">Title:</span>
              <p className="text-gray-900">{formData.title}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Category:</span>
              <p className="text-gray-900">{formData.category}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-500">Description:</span>
              <p className="text-gray-900 line-clamp-3">{formData.description}</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Property Details</h3>
            <button
              type="button"
              onClick={() => editStep(1)}
              className="text-[#2B256D] hover:text-[#1f1a5a] flex items-center text-sm"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-500">Price:</span>
              <p className="text-gray-900 text-xl font-bold">₹{formData.price?.toLocaleString()}</p>
            </div>
            {formData.specifications && formData.specifications.length > 0 && (
              <div>
                <span className="text-sm font-medium text-gray-500">Specifications:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {formData.specifications.map((spec, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {formData.features && formData.features.length > 0 && (
              <div>
                <span className="text-sm font-medium text-gray-500">Features:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {formData.features.map((feature, index) => (
                    <span key={index} className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Documents</h3>
            <button
              type="button"
              onClick={() => editStep(2)}
              className="text-[#2B256D] hover:text-[#1f1a5a] flex items-center text-sm"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </button>
          </div>
          <div className="flex items-center">
            <FileText className="w-5 h-5 text-gray-400 mr-2" />
            <span className="text-gray-900">
              {formData.documents?.length || 0} documents uploaded
            </span>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Location</h3>
            <button
              type="button"
              onClick={() => editStep(3)}
              className="text-[#2B256D] hover:text-[#1f1a5a] flex items-center text-sm"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
              <div>
                <p className="text-gray-900">{formData.address}</p>
                <p className="text-gray-600">{formData.locality}, {formData.city} - {formData.pincode}</p>
                {formData.landmark && (
                  <p className="text-sm text-gray-600">Near: {formData.landmark}</p>
                )}
                <div className="flex gap-4 mt-2 text-sm text-gray-500">
                  <span>Age: {formData.propertyAge}</span>
                  <span>Facing: {formData.facing}</span>
                  {formData.floorNumber && <span>Floor: {formData.floorNumber}</span>}
                </div>
                {formData.coordinates && (
                  <p className="text-sm text-gray-500">
                    Coordinates: {formData.coordinates.lat.toFixed(4)}, {formData.coordinates.lng.toFixed(4)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Media */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Media</h3>
            <button
              type="button"
              onClick={() => editStep(4)}
              className="text-[#2B256D] hover:text-[#1f1a5a] flex items-center text-sm"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </button>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center">
              <Image className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-gray-900">
                {formData.images?.length || 0} images
              </span>
            </div>
            <div className="flex items-center">
              <Video className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-gray-900">
                {formData.videos?.length || 0} videos
              </span>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Terms & Conditions</p>
              <p>
                By submitting this listing, you agree to our terms of service and confirm that 
                all information provided is accurate and you have the right to list this property.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={onPrev}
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