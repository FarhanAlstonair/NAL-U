import React from "react";

export function CampaignsPromotions() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Campaigns & Promotions</h1>
      
      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Active Campaigns</h3>
          <p className="text-2xl font-bold text-blue-600">24</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Campaign Revenue</h3>
          <p className="text-2xl font-bold text-green-600">₹8.5L</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Pending Requests</h3>
          <p className="text-2xl font-bold text-yellow-600">12</p>
        </div>
      </div>

      {/* Active Campaigns */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Active Campaigns</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Campaign ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#C001</td>
                <td className="px-6 py-4 text-sm text-gray-900">Luxury Villa Owner</td>
                <td className="px-6 py-4 text-sm text-gray-900">Boost</td>
                <td className="px-6 py-4 text-sm text-gray-900">7 days</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Active</span></td>
                <td className="px-6 py-4 text-sm text-gray-900">₹25,000</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#C002</td>
                <td className="px-6 py-4 text-sm text-gray-900">Premium Apartment</td>
                <td className="px-6 py-4 text-sm text-gray-900">Banner</td>
                <td className="px-6 py-4 text-sm text-gray-900">14 days</td>
                <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Pending</span></td>
                <td className="px-6 py-4 text-sm text-gray-900">₹15,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Ad Slots */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Homepage Ad Slots</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <h3 className="font-medium">Hero Banner Slot</h3>
              <p className="text-sm text-gray-500">₹50,000/week</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded text-sm">Assign Property</button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <h3 className="font-medium">Sidebar Slot</h3>
              <p className="text-sm text-gray-500">₹25,000/week</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded text-sm">Assign Property</button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <h3 className="font-medium">Bottom Banner</h3>
              <p className="text-sm text-gray-500">₹30,000/week</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded text-sm">Assign Property</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}