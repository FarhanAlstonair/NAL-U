import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Upload, FileText, X } from 'lucide-react';
import { ListingFormData, FormStepProps } from '../../types/listing';
import { fileUtils } from '../../utils/fileUtils';

const documentTypes = [
  'Property Ownership Documents',
  'Building Approvals',
  'Property Tax Receipts',
  'NOC Certificates',
  'Floor Plans',
  'Other'
];

export const DocumentsStep: React.FC<FormStepProps> = ({ onNext, onPrev, isFirst, isLast }) => {
  const { setValue, watch } = useFormContext<ListingFormData>();
  const [selectedDocType, setSelectedDocType] = useState('');
  const [dragActive, setDragActive] = useState(false);
  
  const documents = watch('documents') || [];
  const requiredDocs = watch('requiredDocs') || [];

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

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && selectedDocType) {
      handleFileUpload(e.dataTransfer.files, selectedDocType);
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Documents</h2>
        <p className="text-gray-600">Upload required property documents</p>
      </div>

      <div className="space-y-6">
        {/* Document Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Document Type
          </label>
          <select
            value={selectedDocType}
            onChange={(e) => setSelectedDocType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-transparent"
          >
            <option value="">Choose document type...</option>
            {documentTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* File Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-[#2B256D] bg-blue-50' 
              : selectedDocType 
                ? 'border-gray-300 hover:border-[#2B256D] cursor-pointer' 
                : 'border-gray-200 cursor-not-allowed opacity-50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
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
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <div className="text-lg font-medium text-gray-900 mb-2">
              {selectedDocType ? `Upload ${selectedDocType}` : 'Select document type first'}
            </div>
            <div className="text-gray-600">
              Drag and drop files here, or click to browse
            </div>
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
                    <FileText className="w-8 h-8 text-[#2B256D] mr-3" />
                    <div>
                      <div className="font-medium text-gray-900">{doc.file.name}</div>
                      <div className="text-sm text-gray-600">
                        {doc.type} • {fileUtils.formatFileSize(doc.file.size)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDocument(index)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <X className="w-5 h-5" />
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
          onClick={onNext}
          className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#0056D2]/90 transition-colors font-medium"
        >
          Next: Location
        </button>
      </div>
    </motion.div>
  );
};