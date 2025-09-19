import React from "react";
import { Calendar, Clock, MapPin, Phone, CheckCircle, XCircle, Edit, Trash2 } from "lucide-react";
import { Button } from "../ui/button";

export function ScheduledVisits() {
  const scheduledVisits = [
    {
      id: 1,
      propertyTitle: "Luxury Villa in Gurgaon",
      propertyLocation: "Sector 45, Gurgaon",
      date: "2024-12-24",
      time: "2:00 PM",
      status: "confirmed",
      agentName: "Rajesh Kumar",
      agentPhone: "+91 98765 43210",
      notes: "Bring ID proof and income documents"
    },
    {
      id: 2,
      propertyTitle: "Modern Apartment in Mumbai",
      propertyLocation: "Bandra West, Mumbai",
      date: "2024-12-25",
      time: "11:00 AM",
      status: "pending",
      agentName: "Priya Sharma",
      agentPhone: "+91 87654 32109",
      notes: "Property viewing with family"
    },
    {
      id: 3,
      propertyTitle: "Penthouse in Bangalore",
      propertyLocation: "Koramangala, Bangalore",
      date: "2024-12-22",
      time: "4:00 PM",
      status: "completed",
      agentName: "Amit Patel",
      agentPhone: "+91 76543 21098",
      notes: "Visited with spouse, liked the property"
    },
    {
      id: 4,
      propertyTitle: "Villa in Noida",
      propertyLocation: "Sector 62, Noida",
      date: "2024-12-20",
      time: "10:00 AM",
      status: "cancelled",
      agentName: "Sunita Gupta",
      agentPhone: "+91 65432 10987",
      notes: "Cancelled due to budget constraints"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const upcomingVisits = scheduledVisits.filter(visit => 
    visit.status === 'confirmed' || visit.status === 'pending'
  );

  const pastVisits = scheduledVisits.filter(visit => 
    visit.status === 'completed' || visit.status === 'cancelled'
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Scheduled Property Visits</h2>
          <p className="text-gray-600">Manage your property viewing appointments</p>
        </div>
        <Button className="bg-[#0056D2] hover:bg-[#0041A3]">
          <Calendar className="w-4 h-4 mr-2" />
          Schedule New Visit
        </Button>
      </div>

      {/* Upcoming Visits */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Visits ({upcomingVisits.length})</h3>
        <div className="space-y-4">
          {upcomingVisits.map((visit) => (
            <div key={visit.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{visit.propertyTitle}</h4>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(visit.status)}`}>
                      {getStatusIcon(visit.status)}
                      {visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.propertyLocation}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.agentName} - {visit.agentPhone}</span>
                    </div>
                  </div>
                  
                  {visit.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg mb-4">
                      <p className="text-sm text-gray-700">{visit.notes}</p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Visits */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Past Visits ({pastVisits.length})</h3>
        <div className="space-y-4">
          {pastVisits.map((visit) => (
            <div key={visit.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 opacity-75">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{visit.propertyTitle}</h4>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(visit.status)}`}>
                      {getStatusIcon(visit.status)}
                      {visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.propertyLocation}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="text-sm">{visit.agentName}</span>
                    </div>
                  </div>
                  
                  {visit.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700">{visit.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {scheduledVisits.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No visits scheduled</h3>
          <p className="text-gray-600">Schedule property visits to view them in person</p>
          <Button className="mt-4 bg-[#0056D2] hover:bg-[#0041A3]">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Your First Visit
          </Button>
        </div>
      )}
    </div>
  );
}