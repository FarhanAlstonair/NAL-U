import React from "react";

export function SecurityAudit() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Security & Audit</h1>
      
      {/* Security Health Score */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Security Health Score</h2>
        </div>
        <div className="p-6">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 relative">
              <div className="w-full h-full rounded-full border-8 border-gray-200 flex items-center justify-center">
                <span className="text-3xl font-bold text-green-600">95%</span>
              </div>
            </div>
            <p className="text-green-600 font-medium">Excellent Security Status</p>
          </div>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Audit Logs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Log ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User/Admin</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Entity Affected</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#A001</td>
                <td className="px-6 py-4 text-sm text-gray-900">admin@nal.com</td>
                <td className="px-6 py-4 text-sm text-gray-500">User Role Updated</td>
                <td className="px-6 py-4 text-sm text-gray-500">User #U001</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-20 14:30</td>
                <td className="px-6 py-4 text-sm text-gray-500">192.168.1.100</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Success</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#A002</td>
                <td className="px-6 py-4 text-sm text-gray-900">finance@nal.com</td>
                <td className="px-6 py-4 text-sm text-gray-500">Payment Approved</td>
                <td className="px-6 py-4 text-sm text-gray-500">Transaction #TXN001</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-20 13:45</td>
                <td className="px-6 py-4 text-sm text-gray-500">192.168.1.101</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Success</span></td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#A003</td>
                <td className="px-6 py-4 text-sm text-gray-900">user@example.com</td>
                <td className="px-6 py-4 text-sm text-gray-500">Failed Login Attempt</td>
                <td className="px-6 py-4 text-sm text-gray-500">User Account</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-20 12:15</td>
                <td className="px-6 py-4 text-sm text-gray-500">203.45.67.89</td>
                <td className="px-6 py-4"><span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Failed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Suspicious Activity Alerts */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Suspicious Activity Alerts</h2>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">Multiple Failed Logins</p>
                <p className="text-xs text-red-600">User ID #U005 - 5 failed attempts in 10 minutes</p>
              </div>
              <button className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm">Investigate</button>
            </div>
            <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-yellow-800">Unusual IP Location</p>
                <p className="text-xs text-yellow-600">Admin login from new location: Singapore</p>
              </div>
              <button className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm">Verify</button>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-orange-800">Bulk Data Access</p>
                <p className="text-xs text-orange-600">User downloaded 500+ property records</p>
              </div>
              <button className="bg-orange-100 text-orange-800 px-3 py-1 rounded text-sm">Review</button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Security Settings</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <h3 className="font-medium">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600">Require 2FA for all admin accounts</p>
              </div>
              <div className="flex items-center">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs mr-2">Enabled</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <h3 className="font-medium">Session Timeout</h3>
                <p className="text-sm text-gray-600">Auto-logout after inactivity</p>
              </div>
              <div className="flex items-center">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2">30 minutes</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <h3 className="font-medium">IP Whitelist</h3>
                <p className="text-sm text-gray-600">Restrict admin access to specific IPs</p>
              </div>
              <div className="flex items-center">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs mr-2">Partial</span>
                <button className="text-blue-600 text-sm">Configure</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}