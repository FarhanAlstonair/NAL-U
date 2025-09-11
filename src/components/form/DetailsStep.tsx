import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { ListingFormData, FormStepProps } from '../../types/listing';
import { validation } from '../../utils/validation';

const commonSpecifications = [
  'Air Conditioning',
  'Parking Space',
  'Balcony',
  'Furnished',
  'Semi-Furnished',
  'Unfurnished',
  'Elevator',
  'Security',
  'Power Backup',
  'Water Supply'
];

export const DetailsStep: React.FC<FormStepProps> = ({ onNext, onPrev, isFirst, isLast }) => {
  const { register, formState: { errors }, trigger, watch, setValue } = useFormContext<ListingFormData>();
  const [customFeature, setCustomFeature] = useState('');
  const specifications = watch('specifications') || [];
  const features = watch('features') || [];

  const handleSpecificationChange = (spec: string, checked: boolean) => {
    const current = specifications || [];
    if (checked) {
      setValue('specifications', [...current, spec]);
    } else {
      setValue('specifications', current.filter(s => s !== spec));
    }
  };

  const addCustomFeature = () => {
    if (customFeature.trim()) {
      const current = features || [];
      setValue('features', [...current, customFeature.trim()]);
      setCustomFeature('');
    }
  };

  const removeFeature = (index: number) => {
    const current = features || [];
    setValue('features', current.filter((_, i) => i !== index));
  };

  const handleNext = async () => {
    const isValid = await trigger(['price']);
    if (isValid) onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Details</h2>
        <p className="text-gray-600">Add pricing and specifications</p>
      </div>

      <div className="space-y-6">
        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price (₹) *
          </label>
          <input
            type="number"
            {...register('price', {
              ...validation.required('Price is required'),
              ...validation.min(1, 'Price must be greater than 0')
            })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-transparent"
            placeholder="e.g., 8500000"
          />
          {errors.price && (
            <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
          )}
        </div>

        {/* Specifications */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Property Specifications
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {commonSpecifications.map(spec => (
              <label key={spec} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={specifications.includes(spec)}
                  onChange={(e) => handleSpecificationChange(spec, e.target.checked)}
                  className="w-4 h-4 text-[#2B256D] border-gray-300 rounded focus:ring-[#2B256D]"
                />
                <span className="text-sm text-gray-700">{spec}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Custom Features */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Additional Features
          </label>
          
          {/* Add Feature Input */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={customFeature}
              onChange={(e) => setCustomFeature(e.target.value)}
              placeholder="Add custom feature..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addCustomFeature()}
            />
            <button
              type="button"
              onClick={addCustomFeature}
              className="px-4 py-2 bg-[#2B256D] text-white rounded-lg hover:bg-[#1f1a5a] transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Feature Tags */}
          {features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {feature}
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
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
          onClick={handleNext}
          className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
        >
          Next: Documents
        </button>
      </div>
    </motion.div>
  );
};