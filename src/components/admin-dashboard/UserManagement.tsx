import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Download, Plus, UserPlus, Users, UserCheck, Clock, 
  CheckCircle, UserMinus
} from "lucide-react";

export function UserManagement() {
  return (
    <div className="space-y-6">
      {/* User Management Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">User & Role Management</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Import CSV
          </Button>
          <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3]">
            <UserPlus className="w-4 h-4 mr-1" />
            Add User
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Buyers</p>
                <p className="text-2xl font-bold text-green-600">2,847</p>
              </div>
              <Users className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Sellers</p>
                <p className="text-2xl font-bold text-blue-600">1,234</p>
              </div>
              <UserCheck className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Agents</p>
                <p className="text-2xl font-bold text-purple-600">456</p>
              </div>
              <UserCheck className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending KYC</p>
                <p className="text-2xl font-bold text-yellow-600">89</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Role</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option value="">All Roles</option>
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
                <option value="agent">Agent</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">KYC Status</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Status</label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Date Created</label>
              <Input type="date" className="w-full" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Users List</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <CheckCircle className="w-4 h-4 mr-1" />
                Bulk Approve KYC
              </Button>
              <Button variant="outline" size="sm">
                <UserMinus className="w-4 h-4 mr-1" />
                Bulk Suspend
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Full Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#U001</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Doe</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">john@example.com</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">+91 98765 43210</td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Badge className="bg-blue-100 text-blue-800">Buyer</Badge>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-15</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">View</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm" className="text-red-600">Suspend</Button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#U002</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Jane Smith</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">jane@example.com</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">+91 98765 43211</td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Badge className="bg-green-100 text-green-800">Seller</Badge>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Badge className="bg-yellow-100 text-yellow-800">Pending KYC</Badge>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-16</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-19</td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">View</Button>
                      <Button variant="ghost" size="sm" className="text-green-600">Approve KYC</Button>
                      <Button variant="ghost" size="sm" className="text-red-600">Reject KYC</Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}