import React from "react";

export function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Active Users</h3>
          <p className="text-2xl font-bold text-blue-600">4,567</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Active Listings</h3>
          <p className="text-2xl font-bold text-green-600">2,890</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Monthly Revenue</h3>
          <p className="text-2xl font-bold text-purple-600">₹12.5L</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Engagement Rate</h3>
          <p className="text-2xl font-bold text-yellow-600">78%</p>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Listing Growth Trend</h2>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-500">Chart Component Placeholder</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Revenue Breakdown</h2>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-500">Chart Component Placeholder</p>
            </div>
          </div>
        </div>
      </div>

      {/* User Distribution */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">User Distribution</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">62%</div>
              <div className="text-sm text-gray-600">Buyers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">28%</div>
              <div className="text-sm text-gray-600">Sellers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">10%</div>
              <div className="text-sm text-gray-600">Agents</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}