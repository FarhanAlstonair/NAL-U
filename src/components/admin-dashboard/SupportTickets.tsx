import React from "react";

export function SupportTickets() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Support & Tickets</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Avg Resolution Time</h3>
          <p className="text-2xl font-bold text-blue-600">4.2h</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Total Open Tickets</h3>
          <p className="text-2xl font-bold text-yellow-600">67</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-600">Escalation Rate</h3>
          <p className="text-2xl font-bold text-red-600">12%</p>
        </div>
      </div>

      {/* Support Tickets Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Support Tickets</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Query Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="bg-red-50">
                <td className="px-6 py-4 text-sm text-gray-900">#T001</td>
                <td className="px-6 py-4 text-sm text-gray-900">John Doe</td>
                <td className="px-6 py-4 text-sm text-gray-500">Payment</td>
                <td className="px-6 py-4"><span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">High</span></td>
                <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Escalated</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">Admin Team</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-20</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="text-blue-600 text-sm">View</button>
                    <button className="text-green-600 text-sm">Reassign</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#T002</td>
                <td className="px-6 py-4 text-sm text-gray-900">Jane Smith</td>
                <td className="px-6 py-4 text-sm text-gray-500">Property</td>
                <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Medium</span></td>
                <td className="px-6 py-4"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Open</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">Support Team</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-19</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="text-blue-600 text-sm">View</button>
                    <button className="text-green-600 text-sm">Assign</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900">#T003</td>
                <td className="px-6 py-4 text-sm text-gray-900">Mike Johnson</td>
                <td className="px-6 py-4 text-sm text-gray-500">Technical</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Low</span></td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Resolved</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">Tech Team</td>
                <td className="px-6 py-4 text-sm text-gray-500">2024-01-18</td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 text-sm">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Communication Panel */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Send Notification</h2>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input type="text" placeholder="Enter notification title" className="w-full p-2 border border-gray-300 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea placeholder="Enter notification message" className="w-full p-2 border border-gray-300 rounded resize-none" rows={4}></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
              <select className="w-full p-2 border border-gray-300 rounded">
                <option value="all">All Users</option>
                <option value="buyers">Buyers Only</option>
                <option value="sellers">Sellers Only</option>
                <option value="agents">Agents Only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Channel</label>
              <select className="w-full p-2 border border-gray-300 rounded">
                <option value="push">App Push</option>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Send Notification</button>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded">Preview</button>
          </div>
        </div>
      </div>
    </div>
  );
}