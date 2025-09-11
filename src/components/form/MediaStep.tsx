import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Upload, Image, Video, X, Eye } from 'lucide-react';
import { ListingFormData, FormStepProps } from '../../types/listing';
import { fileUtils } from '../../utils/fileUtils';

const imageCategoryOptions = [
  'Exterior',
  'Living Room',
  'Kitchen',
  'Bedroom',
  'Bathroom',
  'Balcony',
  'Other'
];

export const MediaStep: React.FC<FormStepProps> = ({ onNext, onPrev, isFirst, isLast }) => {
  const { setValue, watch } = useFormContext<ListingFormData>();
  const [selectedCategory, setSelectedCategory] = useState('Exterior');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const images = watch('images') || [];
  const videos = watch('videos') || [];
  const imageCategories = watch('imageCategories') || {};

  const handleImageUpload = (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    const newImages = [...images, ...fileArray];
    setValue('images', newImages);

    // Add to selected category
    const currentCategoryImages = imageCategories[selectedCategory] || [];
    setValue('imageCategories', {
      ...imageCategories,
      [selectedCategory]: [...currentCategoryImages, ...fileArray]
    });
  };

  const handleVideoUpload = (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    setValue('videos', [...videos, ...fileArray]);
  };

  const removeImage = (index: number) => {
    const imageToRemove = images[index];
    const newImages = images.filter((_, i) => i !== index);
    setValue('images', newImages);

    // Remove from categories
    const updatedCategories = { ...imageCategories };
    Object.keys(updatedCategories).forEach(category => {
      updatedCategories[category] = updatedCategories[category].filter(img => img !== imageToRemove);
    });
    setValue('imageCategories', updatedCategories);
  };

  const removeVideo = (index: number) => {
    const newVideos = videos.filter((_, i) => i !== index);
    setValue('videos', newVideos);
  };

  const previewFile = async (file: File) => {
    if (fileUtils.isImageFile(file)) {
      const preview = await fileUtils.createFilePreview(file);
      setPreviewImage(preview);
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Media</h2>
        <p className="text-gray-600">Upload images and videos to showcase your property</p>
      </div>

      <div className="space-y-8">
        {/* Image Upload Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Images</h3>
          
          {/* Category Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Category for Upload
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-transparent"
            >
              {imageCategoryOptions.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Image Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2B256D] transition-colors">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files)}
              className="hidden"
              id="images-upload"
            />
            <label htmlFor="images-upload" className="cursor-pointer">
              <Image className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <div className="text-lg font-medium text-gray-900 mb-2">
                Upload to {selectedCategory}
              </div>
              <div className="text-gray-600">
                Drag and drop images here, or click to browse
              </div>
              <div className="text-sm text-gray-500 mt-2">
                JPG, PNG, WebP up to 5MB each
              </div>
            </label>
          </div>

          {/* Image Preview by Category */}
          {Object.keys(imageCategories).map(category => {
            const categoryImages = imageCategories[category] || [];
            if (categoryImages.length === 0) return null;

            return (
              <div key={category} className="mt-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  {category} ({categoryImages.length})
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categoryImages.map((file, index) => {
                    const globalIndex = images.indexOf(file);
                    return (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`${category} ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity rounded-lg flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 flex gap-2">
                            <button
                              type="button"
                              onClick={() => previewFile(file)}
                              className="p-2 bg-white rounded-full text-gray-700 hover:text-[#2B256D]"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeImage(globalIndex)}
                              className="p-2 bg-white rounded-full text-red-600 hover:text-red-800"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Video Upload Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Videos</h3>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2B256D] transition-colors">
            <input
              type="file"
              multiple
              accept="video/*"
              onChange={(e) => handleVideoUpload(e.target.files)}
              className="hidden"
              id="videos-upload"
            />
            <label htmlFor="videos-upload" className="cursor-pointer">
              <Video className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <div className="text-lg font-medium text-gray-900 mb-2">
                Upload Property Videos
              </div>
              <div className="text-gray-600">
                Add video tours to showcase your property
              </div>
              <div className="text-sm text-gray-500 mt-2">
                MP4, MOV, AVI up to 50MB each
              </div>
            </label>
          </div>

          {/* Video List */}
          {videos.length > 0 && (
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-3">
                Uploaded Videos ({videos.length})
              </h4>
              <div className="space-y-3">
                {videos.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                    <div className="flex items-center">
                      <Video className="w-8 h-8 text-[#2B256D] mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">{file.name}</div>
                        <div className="text-sm text-gray-600">
                          {fileUtils.formatFileSize(file.size)}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Media Tips */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-medium text-yellow-900 mb-2">Media Tips:</h4>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>• Upload high-quality, well-lit images</li>
            <li>• Include photos of all rooms and exterior</li>
            <li>• Videos should be stable and well-focused</li>
            <li>• First image will be used as the main property photo</li>
            <li>• Minimum 5 images recommended for better visibility</li>
          </ul>
        </div>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative max-w-4xl max-h-full p-4">
            <img src={previewImage} alt="Preview" className="max-w-full max-h-full object-contain" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300"
            >
              <X className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}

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
          Next: Review
        </button>
      </div>
    </motion.div>
  );
};