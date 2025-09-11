import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Calendar, Video, MapPin, Clock, Phone, MessageCircle, Check, X, Plus, CalendarClock } from "lucide-react";
import { mockBookings, mockBuyers, mockProperties, getBuyerById, getPropertyById } from "../lib/mock-data";
import { useState } from "react";

export default function Bookings() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [rescheduleDialog, setRescheduleDialog] = useState<{ open: boolean; bookingId?: string }>({ open: false });
  const [rescheduleData, setRescheduleData] = useState({ date: "", time: "" });
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800";
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "virtual" ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />;
  };

  const getTypeColor = (type: string) => {
    return type === "virtual" 
      ? "bg-blue-100 text-blue-800" 
      : "bg-green-100 text-green-800";
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  // Filter bookings
  const filteredBookings = mockBookings.filter(booking => {
    const statusMatch = statusFilter === "all" || booking.status === statusFilter;
    const typeMatch = typeFilter === "all" || booking.type === typeFilter;
    return statusMatch && typeMatch;
  });

  // Calculate stats
  const todayBookings = mockBookings.filter(b => {
    const today = new Date();
    return b.scheduledDate.toDateString() === today.toDateString();
  }).length;
  
  const pendingBookings = mockBookings.filter(b => b.status === "pending").length;
  const completedThisWeek = mockBookings.filter(b => b.status === "completed").length;

  const handleReschedule = (bookingId: string) => {
    setRescheduleDialog({ open: true, bookingId });
    setRescheduleData({ date: "", time: "" });
  };

  const submitReschedule = () => {
    // Here you would typically call an API to reschedule the booking
    console.log("Rescheduling booking", rescheduleDialog.bookingId, "to", rescheduleData);
    setRescheduleDialog({ open: false });
    setRescheduleData({ date: "", time: "" });
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Appointment Bookings</h2>
      </div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Property Viewings & Appointments</h1>
            <p className="text-muted-foreground">Manage property viewing appointments and virtual tours</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Viewing
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Viewings</p>
                  <p className="text-2xl font-bold text-foreground">{todayBookings}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Approval</p>
                  <p className="text-2xl font-bold text-orange-600">{pendingBookings}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-green-600">{completedThisWeek}</p>
                </div>
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Virtual Tours</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {mockBookings.filter(b => b.type === "virtual").length}
                  </p>
                </div>
                <Video className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4 mb-6">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40" data-testid="filter-status">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-40" data-testid="filter-type">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              <SelectItem value="virtual">Virtual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Bookings Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-hidden">
              <table className="w-full min-w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Visitor
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Property
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Scheduled
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-0">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredBookings.map((booking) => {
                    const buyer = getBuyerById(booking.buyerId);
                    const property = getPropertyById(booking.propertyId);
                    
                    if (!buyer || !property) return null;
                    
                    return (
                      <tr key={booking.id} className="hover:bg-muted/50" data-testid={`booking-row-${booking.id}`}>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-primary-foreground text-xs font-medium">
                                {buyer.firstName?.[0]}{buyer.lastName?.[0]}
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {buyer.firstName} {buyer.lastName}
                              </p>
                              <p className="text-xs text-muted-foreground">{buyer.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={property.images?.[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                              alt={property.title}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <div>
                              <p className="text-sm font-medium text-foreground">{property.title}</p>
                              <p className="text-xs text-muted-foreground">{property.location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <Badge className={getTypeColor(booking.type)}>
                            {getTypeIcon(booking.type)}
                            <span className="ml-1 capitalize">{booking.type}</span>
                          </Badge>
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {formatDateTime(booking.scheduledDate)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Duration: 1 hour
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            {booking.status === "pending" && (
                              <>
                                <Button size="sm" data-testid={`approve-booking-${booking.id}`}>
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="destructive" data-testid={`reject-booking-${booking.id}`}>
                                  <X className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            {(booking.status === "confirmed" || booking.status === "pending") && (
                              <>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleReschedule(booking.id)}
                                  data-testid={`reschedule-booking-${booking.id}`}
                                >
                                  <CalendarClock className="h-4 w-4" />
                                </Button>
                                {booking.status === "confirmed" && (
                                  <>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      data-testid={`call-visitor-${booking.id}`}
                                    >
                                      <Phone className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      data-testid={`message-visitor-${booking.id}`}
                                    >
                                      <MessageCircle className="h-4 w-4" />
                                    </Button>
                                  </>
                                )}
                              </>
                            )}
                            {booking.type === "virtual" && booking.status === "confirmed" && (
                              <Button
                                size="sm"
                                variant="secondary"
                                data-testid={`join-virtual-${booking.id}`}
                              >
                                <Video className="h-4 w-4 mr-1" />
                                Join
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Reschedule Dialog */}
        <Dialog open={rescheduleDialog.open} onOpenChange={(open) => setRescheduleDialog({ open })}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Reschedule Appointment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="reschedule-date">New Date</Label>
                <Input
                  id="reschedule-date"
                  type="date"
                  value={rescheduleData.date}
                  onChange={(e) => setRescheduleData(prev => ({ ...prev, date: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <Label htmlFor="reschedule-time">New Time</Label>
                <Input
                  id="reschedule-time"
                  type="time"
                  value={rescheduleData.time}
                  onChange={(e) => setRescheduleData(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setRescheduleDialog({ open: false })}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={submitReschedule}
                  disabled={!rescheduleData.date || !rescheduleData.time}
                >
                  Reschedule
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
    </div>
  );
}
