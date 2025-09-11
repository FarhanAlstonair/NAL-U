import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, FormProvider } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { ListingFormData, FormStep } from '../types/listing';
import { useFormDraft } from '../hooks/useFormDraft';
import { useListingContext } from '../context/ListingContext';
import { Toast } from '../components/Toast';

// Form Steps
import { BasicInfoStep } from '../components/form/BasicInfoStep';
import { DetailsStep } from '../components/form/DetailsStep';
import { DocumentsStep } from '../components/form/DocumentsStep';
import { LocationStep } from '../components/form/LocationStep';
import { MediaStep } from '../components/form/MediaStep';
import { ReviewStep } from '../components/form/ReviewStep';

const steps: FormStep[] = [
  { id: 'basic', title: 'Basic Info', component: BasicInfoStep },
  { id: 'details', title: 'Details', component: DetailsStep },
  { id: 'documents', title: 'Documents', component: DocumentsStep },
  { id: 'location', title: 'Location', component: LocationStep },
  { id: 'media', title: 'Media', component: MediaStep },
  { id: 'review', title: 'Review', component: ReviewStep }
];

export const ListingForm: React.FC = () => {
  const navigate = useNavigate();
  const { currentStep, setCurrentStep, isSubmitting, toast, showToast } = useListingContext();

  const methods = useForm<ListingFormData>({
    defaultValues: {
      title: '',
      category: '',
      description: '',
      price: 0,
      specifications: [],
      features: [],
      documents: [],
      requiredDocs: [],
      address: '',
      city: '',
      coordinates: undefined,
      pincode: '',
      locality: '',
      landmark: '',
      propertyAge: '',
      floorNumber: '',
      totalFloors: '',
      facing: '',
      images: [],
      videos: [],
      imageCategories: {}
    }
  });

  // Auto-save draft functionality
  useFormDraft(methods.watch, methods.setValue);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Properties
          </button>
          <div className="text-sm text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    index < currentStep
                      ? 'bg-[#2B256D] text-white'
                      : index === currentStep
                      ? 'bg-[#2B256D] text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index < currentStep ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={`ml-2 text-sm font-medium transition-colors ${
                    index <= currentStep ? 'text-[#2B256D]' : 'text-gray-600'
                  }`}
                >
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 transition-colors ${
                      index < currentStep ? 'bg-[#2B256D]' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
          <FormProvider {...methods}>
            <AnimatePresence mode="wait">
              <CurrentStepComponent
                key={currentStep}
                onNext={handleNext}
                onPrev={handlePrev}
                isFirst={currentStep === 0}
                isLast={currentStep === steps.length - 1}
              />
            </AnimatePresence>
          </FormProvider>
        </div>

        {/* Loading Overlay */}
        {isSubmitting && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
            <div className="bg-white rounded-lg p-6 flex items-center space-x-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#2B256D]"></div>
              <span className="text-gray-900">Submitting your listing...</span>
            </div>
          </div>
        )}

        {/* Toast Notifications */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => showToast('', 'success')}
          />
        )}
      </div>
    </div>
  );
};