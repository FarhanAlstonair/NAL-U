import React from "react";
import { MessageSquare, Clock, CheckCircle, XCircle, Eye, Phone, Mail } from "lucide-react";
import { Button } from "../ui/button";

export function InquiryManagement() {
  const inquiries = [
    {
      id: 1,
      propertyTitle: "Luxury Villa in Gurgaon",
      propertyLocation: "Sector 45, Gurgaon",
      inquiryDate: "2024-12-20",
      status: "pending",
      agentName: "Rajesh Kumar",
      agentPhone: "+91 98765 43210",
      agentEmail: "rajesh@nalindia.com",
      message: "I'm interested in this property. Can we schedule a visit this weekend?",
      response: null
    },
    {
      id: 2,
      propertyTitle: "Modern Apartment in Mumbai",
      propertyLocation: "Bandra West, Mumbai",
      inquiryDate: "2024-12-18",
      status: "responded",
      agentName: "Priya Sharma",
      agentPhone: "+91 87654 32109",
      agentEmail: "priya@nalindia.com",
      message: "What are the amenities available? Is parking included?",
      response: "Hi! The property includes gym, swimming pool, and covered parking. Would you like to schedule a visit?"
    },
    {
      id: 3,
      propertyTitle: "Penthouse in Bangalore",
      propertyLocation: "Koramangala, Bangalore",
      inquiryDate: "2024-12-15",
      status: "closed",
      agentName: "Amit Patel",
      agentPhone: "+91 76543 21098",
      agentEmail: "amit@nalindia.com",
      message: "Is the property ready for possession? What's the loan process?",
      response: "Property is ready for immediate possession. We can help with loan processing. Please visit our office for documentation."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'responded':
        return 'bg-blue-100 text-blue-800';
      case 'closed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'responded':
        return <MessageSquare className="w-4 h-4" />;
      case 'closed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inquiry Management</h2>
          <p className="text-gray-600">Track your property inquiries and responses</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <span>Pending</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span>Responded</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span>Closed</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {inquiries.map((inquiry) => (
          <div key={inquiry.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{inquiry.propertyTitle}</h3>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(inquiry.status)}`}>
                    {getStatusIcon(inquiry.status)}
                    {inquiry.status.charAt(0).toUpperCase() + inquiry.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{inquiry.propertyLocation}</p>
                <p className="text-xs text-gray-500">Inquiry sent on {inquiry.inquiryDate}</p>
              </div>
              <Button size="sm" variant="outline">
                <Eye className="w-4 h-4 mr-1" />
                View Property
              </Button>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Your Inquiry</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{inquiry.message}</p>
                </div>
                
                {inquiry.response && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Agent Response</h4>
                    <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg">{inquiry.response}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="font-medium">Agent: {inquiry.agentName}</span>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{inquiry.agentPhone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{inquiry.agentEmail}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Phone className="w-4 h-4 mr-1" />
                    Call Agent
                  </Button>
                  <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3]">
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Send Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {inquiries.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No inquiries sent</h3>
          <p className="text-gray-600">Start browsing properties and send inquiries to agents</p>
          <Button className="mt-4 bg-[#0056D2] hover:bg-[#0041A3]">
            Browse Properties
          </Button>
        </div>
      )}
    </div>
  );
}