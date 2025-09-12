import React from "react";

export function FinancialsPayments() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Financials & Payments</h1>
      
      {/* Revenue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Total Revenue</h3>
          <p className="text-2xl font-bold text-blue-600">₹12.5L</p>
          <p className="text-xs text-green-600">+18% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Pending Payments</h3>
          <p className="text-2xl font-bold text-yellow-600">₹2.3L</p>
          <p className="text-xs text-red-600">12 pending transactions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Commission Earned</h3>
          <p className="text-2xl font-bold text-green-600">₹1.8L</p>
          <p className="text-xs text-green-600">+5% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Refunds</h3>
          <p className="text-2xl font-bold text-red-600">₹45K</p>
          <p className="text-xs text-gray-600">8 refund requests</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transaction ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#TXN001</td>
                <td className="px-6 py-4 text-sm text-gray-900">John Doe</td>
                <td className="px-6 py-4 text-sm text-gray-900">₹25,000</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Success</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-20</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#TXN002</td>
                <td className="px-6 py-4 text-sm text-gray-900">Jane Smith</td>
                <td className="px-6 py-4 text-sm text-gray-900">₹15,000</td>
                <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Pending</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-19</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}