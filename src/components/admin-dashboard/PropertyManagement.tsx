import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Plus, Download, CheckCircle, XCircle, Flag, Bookmark, 
  AlertTriangle, DollarSign, Image as ImageIcon
} from "lucide-react";

export function PropertyManagement() {
  const [selectedProperties, setSelectedProperties] = useState<number[]>([]);
  const [showFraudAlerts, setShowFraudAlerts] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    status: ''
  });

  const propertiesData = [
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      owner: "Jane Doe",
      city: "New York",
      price: 1200000,
      marketPrice: 1500000,
      status: "Active",
      category: "Urgent",
      datePosted: "2023-10-26",
      image: "/api/placeholder/300/200",
      isSuspicious: false,
      isDuplicate: false,
      description: "Beautiful luxury apartment in downtown"
    },
    {
      id: 2,
      title: "Spacious Family Villa",
      owner: "John Smith",
      city: "Los Angeles",
      price: 2500000,
      marketPrice: 2800000,
      status: "Pending",
      category: "Premium",
      datePosted: "2023-11-01",
      image: "/api/placeholder/300/200",
      isSuspicious: false,
      isDuplicate: false,
      description: "Spacious family villa with garden"
    },
    {
      id: 3,
      title: "Commercial Office Space",
      owner: "Acme Corp",
      city: "Chicago",
      price: 850000,
      marketPrice: 1700000,
      status: "Suspicious",
      category: "Suspicious",
      datePosted: "2023-11-05",
      image: "/api/placeholder/300/200",
      isSuspicious: true,
      isDuplicate: false,
      description: "Commercial office space for rent"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-[#0056D2] text-white';
      case 'Suspicious': return 'bg-red-100 text-red-800';
      case 'Expired': return 'bg-gray-100 text-gray-800';
      case 'Sold': return 'bg-purple-600 text-white';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isFraudDetected = (property: any) => {
    return property.isSuspicious || property.isDuplicate || (property.price < property.marketPrice * 0.5);
  };

  const handleBulkAction = (action: string) => {
    if (selectedProperties.length === 0) {
      alert('Please select properties first');
      return;
    }
    alert(`Bulk ${action} applied to ${selectedProperties.length} properties`);
  };

  const handlePropertyAction = (propertyId: number, action: string) => {
    alert(`Property ${propertyId} ${action}ed successfully`);
  };

  const handleApplyFilters = () => {
    alert('Filters applied successfully');
  };

  const handleClearFilters = () => {
    setFilters({city: '', type: '', minPrice: '', maxPrice: '', status: ''});
    alert('Filters cleared');
  };

  return (
    <div className="space-y-6">
      {/* Property Management Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Property Management</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-gray-600 border-gray-300 h-8">
            <Download className="w-4 h-4 mr-1" />
            Download Report
          </Button>
          <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3] h-8">
            <Plus className="w-4 h-4 mr-1" />
            Add New Property
          </Button>
        </div>
      </div>

      {/* Filter and Lifecycle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-gray-800">Filter Properties</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-gray-700">City</label>
                <select 
                  value={filters.city}
                  onChange={(e) => setFilters({...filters, city: e.target.value})}
                  className="w-full p-1.5 border border-gray-300 rounded text-xs"
                >
                  <option value="">All Cities</option>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700">Type</label>
                <select 
                  value={filters.type}
                  onChange={(e) => setFilters({...filters, type: e.target.value})}
                  className="w-full p-1.5 border border-gray-300 rounded text-xs"
                >
                  <option value="">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Office Space">Office Space</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleApplyFilters}
                className="bg-[#0056D2] hover:bg-[#0041A3] text-white px-3 py-1.5 h-7 text-xs shadow-sm"
              >
                Apply Filters
              </Button>
              <Button 
                onClick={handleClearFilters}
                variant="outline" 
                className="px-3 py-1.5 h-7 text-xs"
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-gray-200">
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-semibold text-gray-800">Property Lifecycle</CardTitle>
          </CardHeader>
          <CardContent className="pt-1 pb-3">
            <div className="flex items-center justify-center space-x-1">
              <button className="bg-[#0056D2] text-white px-2 py-1 rounded text-xs font-medium shadow-sm">Posted</button>
              <div className="text-[#00BFA6] text-xs">→</div>
              <button className="bg-[#0056D2] text-white px-2 py-1 rounded text-xs font-medium shadow-sm">Approved</button>
              <div className="text-[#00BFA6] text-xs">→</div>
              <button className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs font-medium">Verified</button>
              <div className="text-[#00BFA6] text-xs">→</div>
              <button className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs font-medium">Sold</button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fraud Detection Alerts */}
      {showFraudAlerts && (
        <Card className="shadow-sm border-[#0056D2] bg-blue-50">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-[#0056D2] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Fraud Detection Alerts
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowFraudAlerts(false)}
                className="text-red-600 hover:bg-red-100 h-6 w-6 p-0"
              >
                <XCircle className="w-3 h-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-2">
              {propertiesData.filter(isFraudDetected).map((property) => (
                <div key={property.id} className="flex items-center justify-between p-2 bg-white rounded border border-red-200">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{property.title}</p>
                      <p className="text-xs text-gray-600">
                        {property.price < property.marketPrice * 0.5 && "Price 50% below market"}
                        {property.isDuplicate && "Duplicate description detected"}
                        {property.isSuspicious && "Suspicious activity"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-6 px-2 text-xs text-[#0056D2] border-[#0056D2] hover:bg-[#0056D2] hover:text-white"
                      onClick={() => handlePropertyAction(property.id, 'flag')}
                    >
                      <Flag className="w-3 h-3 mr-1" />
                      Flag
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Property Listings Table */}
      <Card className="shadow-sm border-gray-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold text-gray-800">Property Listings ({propertiesData.length})</CardTitle>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="text-green-500 border-green-500 hover:bg-green-50 h-8 text-xs font-medium"
                onClick={() => handleBulkAction('approve')}
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                Bulk Approve
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-red-500 border-red-500 hover:bg-red-50 h-8 text-xs font-medium"
                onClick={() => handleBulkAction('reject')}
              >
                <XCircle className="w-3 h-3 mr-1" />
                Bulk Reject
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm w-8">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedProperties(propertiesData.map(p => p.id));
                        } else {
                          setSelectedProperties([]);
                        }
                      }}
                    />
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Owner</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">City</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Price</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {propertiesData.map((property) => (
                  <tr 
                    key={property.id} 
                    className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                      isFraudDetected(property) ? 'bg-red-50' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <input 
                        type="checkbox" 
                        className="rounded border-gray-300"
                        checked={selectedProperties.includes(property.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedProperties([...selectedProperties, property.id]);
                          } else {
                            setSelectedProperties(selectedProperties.filter(id => id !== property.id));
                          }
                        }}
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900 text-sm">{property.title}</div>
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{property.owner}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{property.city}</td>
                    <td className="py-3 px-4">
                      <span className={`font-semibold text-sm ${
                        property.price < property.marketPrice * 0.5 ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        ${property.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={`${getStatusColor(property.status)} text-xs font-medium px-2 py-1`}>
                        {property.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {property.status === 'Pending' && (
                          <>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="w-8 h-8 p-0 text-green-500 hover:bg-green-50 border border-green-500 rounded"
                              onClick={() => handlePropertyAction(property.id, 'approve')}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="w-8 h-8 p-0 text-red-500 hover:bg-red-50 border border-red-500 rounded"
                              onClick={() => handlePropertyAction(property.id, 'reject')}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-8 h-8 p-0 text-[#00BFA6] hover:bg-teal-50 border border-[#00BFA6] rounded"
                          onClick={() => handlePropertyAction(property.id, 'flag')}
                        >
                          <Flag className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}