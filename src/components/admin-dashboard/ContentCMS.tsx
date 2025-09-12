import React from "react";

export function ContentCMS() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Content & CMS</h1>
      
      {/* Content Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button className="border-b-2 border-blue-500 py-4 px-1 text-sm font-medium text-blue-600">FAQs</button>
            <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">Policies</button>
            <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">Testimonials</button>
            <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">Blogs</button>
          </nav>
        </div>
        
        {/* FAQs Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Frequently Asked Questions</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Add New FAQ</button>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900">How do I list my property?</h3>
                <p className="text-sm text-gray-600">Step-by-step guide for property listing</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Published</span>
                <button className="text-blue-600 text-sm">Edit</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900">What documents are required?</h3>
                <p className="text-sm text-gray-600">Complete list of required documents</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">Draft</span>
                <button className="text-blue-600 text-sm">Edit</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Success Stories & Testimonials</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm">Add New Story</button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <h4 className="font-medium text-gray-900">Amit Singh</h4>
                  <p className="text-sm text-gray-600">Property Seller</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-3">"Sold my property in just 2 weeks through New Age Land. Excellent service!"</p>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Published</span>
                <button className="text-blue-600 text-sm">Edit</button>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <h4 className="font-medium text-gray-900">Priya Sharma</h4>
                  <p className="text-sm text-gray-600">Property Buyer</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-3">"Found my dream home with great support from the team."</p>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Published</span>
                <button className="text-blue-600 text-sm">Edit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}