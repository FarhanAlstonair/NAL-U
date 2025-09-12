import React from "react";

export function MarketAIInsights() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Market & AI Insights</h1>
      
      {/* AI Insights Card */}
      <div className="bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-lg">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-blue-800 mb-4">AI Market Insights</h2>
          <div className="space-y-3">
            <div className="p-3 bg-white rounded-lg border border-blue-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium text-green-600">Whitefield demand +23%</span> in 30 days, 
                <span className="font-medium text-red-600"> Koramangala supply down 12%</span>
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-blue-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium text-purple-600">Premium segment growth</span> shows 18% increase in luxury property inquiries
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Market Heatmap */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Market Demand Heatmap</h2>
        </div>
        <div className="p-6">
          <div className="h-96 bg-gray-50 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
            <div className="text-center">
              <div className="text-gray-400 mb-2">🗺️</div>
              <p className="text-gray-500">Google Maps Integration with Heatmap Overlay</p>
              <p className="text-sm text-gray-400">Showing demand intensity across cities/localities</p>
            </div>
          </div>
        </div>
      </div>

      {/* Market Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Locality Performance</h2>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-500">Bar Chart Component</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Pricing Trendline (6-12 months)</h2>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-500">Line Chart Component</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Control Panel */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">AI Recommendation Control</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <span className="font-medium">Buyer Recommendations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Enabled</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <span className="font-medium">Seller Pricing Suggestions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Enabled</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <span className="font-medium">Agent Lead Suggestions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Limited</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}