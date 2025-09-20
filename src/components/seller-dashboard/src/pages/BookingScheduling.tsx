import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import { 
  Calendar, 
  Video, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Check, 
  X, 
  Plus, 
  CalendarClock,
  Users,
  Zap,
  CheckCircle,
  XCircle,
  DollarSign,
  AlertTriangle,
  FileText
} from "lucide-react";
import { mockBookings, mockBuyers, mockProperties, getBuyerById, getPropertyById } from "../lib/mock-data";

// Mock data for auction holds
const mockHolds = [
  {
    id: "hold-1",
    auctionId: "auction-1",
    propertyId: "prop-1",
    buyerId: "buyer-1",
    winningBid: 485000,
    holdPeriod: 48,
    holdStarted: new Date("2024-12-16T18:00:00"),
    holdExpires: new Date("2024-12-18T18:00:00"),
    status: "pending_payment",
    depositRequired: 24250,
    depositPaid: false,
    contractSent: true,
    notes: "Buyer requested extended hold period"
  },
  {
    id: "hold-2",
    auctionId: "auction-2",
    propertyId: "prop-2",
    buyerId: "buyer-2",
    winningBid: 367000,
    holdPeriod: 24,
    holdStarted: new Date("2024-12-15T15:00:00"),
    holdExpires: new Date("2024-12-16T15:00:00"),
    status: "payment_confirmed",
    depositRequired: 18350,
    depositPaid: true,
    contractSent: true,
    paymentConfirmedAt: new Date("2024-12-15T20:30:00"),
    notes: ""
  }
];

export default function BookingScheduling() {
  const [activeTab, setActiveTab] = useState("property-visits");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [rescheduleDialog, setRescheduleDialog] = useState<{ open: boolean; bookingId?: string }>({ open: false });
  const [rescheduleData, setRescheduleData] = useState({ date: "", time: "" });
  const [selectedHold, setSelectedHold] = useState<any>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  // Property Visit Requests Component
  const PropertyVisitRequests = () => {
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

    const filteredBookings = mockBookings.filter(booking => {
      const statusMatch = statusFilter === "all" || booking.status === statusFilter;
      const typeMatch = typeFilter === "all" || booking.type === typeFilter;
      return statusMatch && typeMatch;
    });

    const todayBookings = mockBookings.filter(b => {
      const today = new Date();
      return b.scheduledDate.toDateString() === today.toDateString();
    }).length;
    
    const pendingBookings = mockBookings.filter(b => b.status === "pending").length;
    const completedThisWeek = mockBookings.filter(b => b.status === "completed").length;

    const handleApprove = (bookingId: string) => {
      toast({
        title: "Booking Approved",
        description: "The property visit has been approved successfully.",
      });
    };

    const handleReject = (bookingId: string) => {
      toast({
        title: "Booking Rejected",
        description: "The property visit has been rejected.",
        variant: "destructive",
      });
    };

    const handleReschedule = (bookingId: string) => {
      setRescheduleDialog({ open: true, bookingId });
      setRescheduleData({ date: "", time: "" });
    };

    const submitReschedule = () => {
      toast({
        title: "Booking Rescheduled",
        description: `Booking has been rescheduled to ${rescheduleData.date} at ${rescheduleData.time}`,
      });
      setRescheduleDialog({ open: false });
      setRescheduleData({ date: "", time: "" });
    };

    return (
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Today's Viewings</p>
                  <p className="text-3xl font-bold text-blue-800">{todayBookings}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700 font-medium">Pending Approval</p>
                  <p className="text-3xl font-bold text-orange-800">{pendingBookings}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 font-medium">Completed</p>
                  <p className="text-3xl font-bold text-green-800">{completedThisWeek}</p>
                </div>
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-700 font-medium">Virtual Tours</p>
                  <p className="text-3xl font-bold text-purple-800">
                    {mockBookings.filter(b => b.type === "virtual").length}
                  </p>
                </div>
                <Video className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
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
            <SelectTrigger className="w-40">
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
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-muted/50 border-b">
                  <tr>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Visitor</th>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Property</th>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Type</th>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Scheduled</th>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Status</th>
                    <th className="px-2 md:px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredBookings.map((booking) => {
                    const buyer = getBuyerById(booking.buyerId);
                    const property = getPropertyById(booking.propertyId);
                    
                    if (!buyer || !property) return null;
                    
                    return (
                      <tr key={booking.id} className="hover:bg-muted/50">
                        <td className="px-2 md:px-4 py-4">
                          <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-primary-foreground text-xs font-medium">
                                {buyer.firstName?.[0]}{buyer.lastName?.[0]}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{buyer.firstName} {buyer.lastName}</p>
                              <p className="text-xs text-muted-foreground truncate">{buyer.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-2 md:px-4 py-4">
                          <div className="flex items-center gap-2 md:gap-3">
                            <img
                              src={property.images?.[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                              alt={property.title}
                              className="w-8 h-8 md:w-10 md:h-10 rounded object-cover"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{property.title}</p>
                              <p className="text-xs text-muted-foreground truncate">{property.location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-2 md:px-4 py-4">
                          <Badge className={getTypeColor(booking.type)}>
                            {getTypeIcon(booking.type)}
                            <span className="ml-1 capitalize text-xs">{booking.type}</span>
                          </Badge>
                        </td>
                        <td className="px-2 md:px-4 py-4">
                          <div>
                            <p className="text-sm font-medium">{formatDateTime(booking.scheduledDate)}</p>
                            <p className="text-xs text-muted-foreground">Duration: 1 hour</p>
                          </div>
                        </td>
                        <td className="px-2 md:px-4 py-4">
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="px-2 md:px-4 py-4">
                          <div className="flex items-center gap-1">
                            {booking.status === "pending" && (
                              <>
                                <Button size="sm" onClick={() => handleApprove(booking.id)} className="h-8 w-8 p-0">
                                  <Check className="h-3 w-3 md:h-4 md:w-4" />
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => handleReject(booking.id)} className="h-8 w-8 p-0">
                                  <X className="h-3 w-3 md:h-4 md:w-4" />
                                </Button>
                              </>
                            )}
                            {(booking.status === "confirmed" || booking.status === "pending") && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReschedule(booking.id)}
                                className="h-8 w-8 p-0"
                              >
                                <CalendarClock className="h-3 w-3 md:h-4 md:w-4" />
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
                <Button variant="outline" onClick={() => setRescheduleDialog({ open: false })}>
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
  };

  // Auction Hold & Confirmation Component
  const AuctionHoldConfirmation = () => {
    const getStatusColor = (status: string) => {
      switch (status) {
        case "pending_payment":
          return "bg-yellow-100 text-yellow-800";
        case "payment_confirmed":
          return "bg-green-100 text-green-800";
        case "expired":
          return "bg-red-100 text-red-800";
        case "cancelled":
          return "bg-gray-100 text-gray-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case "pending_payment":
          return <Clock className="w-4 h-4" />;
        case "payment_confirmed":
          return <CheckCircle className="w-4 h-4" />;
        case "expired":
          return <XCircle className="w-4 h-4" />;
        case "cancelled":
          return <XCircle className="w-4 h-4" />;
        default:
          return <Clock className="w-4 h-4" />;
      }
    };

    const formatTimeRemaining = (expireDate: Date) => {
      const now = new Date();
      const diff = expireDate.getTime() - now.getTime();
      
      if (diff <= 0) return "Expired";
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 24) {
        const days = Math.floor(hours / 24);
        return `${days}d ${hours % 24}h`;
      }
      if (hours > 0) return `${hours}h ${minutes}m`;
      return `${minutes}m`;
    };

    const handleConfirmPayment = (holdId: string) => {
      toast({
        title: "Payment Confirmed",
        description: "The auction hold payment has been confirmed.",
      });
    };

    return (
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-yellow-700 font-medium">Pending Confirmations</p>
                  <p className="text-3xl font-bold text-yellow-800">
                    {mockHolds.filter(h => h.status === "pending_payment").length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 font-medium">Confirmed Sales</p>
                  <p className="text-3xl font-bold text-green-800">
                    {mockHolds.filter(h => h.status === "payment_confirmed").length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-700 font-medium">Expired Holds</p>
                  <p className="text-3xl font-bold text-red-800">
                    {mockHolds.filter(h => h.status === "expired").length}
                  </p>
                </div>
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Total Hold Value</p>
                  <p className="text-3xl font-bold text-blue-800">
                    ${(mockHolds.reduce((sum, hold) => sum + hold.winningBid, 0) / 1000000).toFixed(1)}M
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Holds List */}
        <div className="space-y-4">
          {mockHolds.map((hold) => {
            const property = getPropertyById(hold.propertyId);
            const buyer = getBuyerById(hold.buyerId);
            const isExpiring = hold.status === "pending_payment" && 
              new Date(hold.holdExpires).getTime() - new Date().getTime() < 6 * 60 * 60 * 1000;
            
            return (
              <Card key={hold.id} className={`${isExpiring ? 'border-orange-300 bg-orange-50' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{property?.title}</h3>
                        <Badge className={getStatusColor(hold.status)} variant="outline">
                          {getStatusIcon(hold.status)}
                          <span className="ml-1">{hold.status.replace('_', ' ')}</span>
                        </Badge>
                        {isExpiring && (
                          <Badge variant="outline" className="bg-orange-100 text-orange-800">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Expiring Soon
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{property?.address}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">${hold.winningBid.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Winning Bid</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <h4 className="font-medium mb-2">Buyer Information</h4>
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="font-medium">{buyer?.firstName} {buyer?.lastName}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">{buyer?.email}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Hold Details</h4>
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Expires:</span> {hold.holdExpires.toLocaleDateString()}
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Remaining:</span> {formatTimeRemaining(hold.holdExpires)}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Payment Status</h4>
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="text-muted-foreground">Deposit Required:</span> ${hold.depositRequired.toLocaleString()}
                        </p>
                        <p className="text-sm">
                          <span className="text-muted-foreground">Deposit Paid:</span> 
                          <Badge variant={hold.depositPaid ? "default" : "secondary"} className="ml-2">
                            {hold.depositPaid ? "Yes" : "No"}
                          </Badge>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {hold.status === "pending_payment" && (
                      <Button size="sm" onClick={() => handleConfirmPayment(hold.id)}>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Confirm Payment
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      Contact Buyer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  // Urgent / Flash Sale Visits Component
  const UrgentFlashSaleVisits = () => {
    const urgentVisits = mockBookings.filter(b => 
      b.type === "visit" && (b.status === "pending" || b.status === "confirmed")
    );

    const getStatusColor = (status: string) => {
      switch (status) {
        case "pending":
          return "bg-yellow-100 text-yellow-800";
        case "confirmed":
          return "bg-green-100 text-green-800";
        case "cancelled":
          return "bg-red-100 text-red-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case "pending":
          return <Clock className="w-4 h-4" />;
        case "confirmed":
          return <CheckCircle className="w-4 h-4" />;
        case "cancelled":
          return <XCircle className="w-4 h-4" />;
        default:
          return <Clock className="w-4 h-4" />;
      }
    };

    const getTimeRemaining = (date: Date) => {
      const now = new Date();
      const diff = date.getTime() - now.getTime();
      
      if (diff <= 0) return "Expired";
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hours > 0) return `${hours}h ${minutes}m`;
      return `${minutes}m`;
    };

    return (
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-700 font-medium">Flash Sale Visits</p>
                  <p className="text-3xl font-bold text-red-800">4</p>
                </div>
                <Zap className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700 font-medium">Urgent Bookings</p>
                  <p className="text-3xl font-bold text-orange-800">6</p>
                </div>
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Total Visitors</p>
                  <p className="text-3xl font-bold text-blue-800">23</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Urgent Visits List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-red-500" />
              Recent Urgent Visits
            </CardTitle>
          </CardHeader>
          <CardContent>
            {urgentVisits.length === 0 ? (
              <div className="text-center py-8">
                <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-muted-foreground mb-2">No urgent visits</h3>
                <p className="text-sm text-muted-foreground">No urgent visit requests found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {urgentVisits.map((visit) => {
                  const property = getPropertyById(visit.propertyId);
                  const buyer = getBuyerById(visit.buyerId);
                  const timeRemaining = getTimeRemaining(visit.scheduledDate);
                  const isUrgent = new Date(visit.scheduledDate).getTime() - new Date().getTime() < 24 * 60 * 60 * 1000;
                  
                  return (
                    <Card key={visit.id} className={`border ${isUrgent ? 'border-red-300 bg-red-50' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{property?.title || "Unknown Property"}</h3>
                              <Badge className={getStatusColor(visit.status)} variant="outline">
                                {getStatusIcon(visit.status)}
                                <span className="ml-1">{visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}</span>
                              </Badge>
                              {isUrgent && (
                                <Badge variant="outline" className="bg-red-100 text-red-800">
                                  <Zap className="w-3 h-3 mr-1" />
                                  Urgent
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              <MapPin className="inline w-4 h-4 mr-1" />
                              {property?.location || "Unknown Location"}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                              <Clock className="inline w-4 h-4 mr-1" />
                              {timeRemaining}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-sm">
                              <strong>Buyer:</strong> {buyer?.firstName} {buyer?.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">{buyer?.email}</p>
                          </div>
                          <div>
                            <p className="text-sm">
                              <strong>Scheduled:</strong> {visit.scheduledDate.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        
                        {visit.notes && (
                          <div className="mb-3 p-3 bg-muted/30 rounded-lg">
                            <p className="text-sm"><strong>Notes:</strong> {visit.notes}</p>
                          </div>
                        )}
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="w-4 h-4 mr-1" />
                            Contact Buyer
                          </Button>
                          {visit.status === "pending" && (
                            <>
                              <Button size="sm">
                                <Check className="w-4 h-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive">
                                <X className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Booking & Scheduling</h1>
          <p className="text-muted-foreground">Manage property visits, auctions, and urgent appointments</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Schedule New
        </Button>
      </div>
<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
  <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto p-1 bg-gray-100 rounded-lg gap-2">
    <TabsTrigger
      value="property-visits"
      className={`flex flex-col items-center gap-2 p-4 md:p-5 rounded-md border shadow-sm transition-all duration-200 cursor-pointer ${
        activeTab === "property-visits" 
          ? "bg-[#0056D2] text-white border-[#0056D2]" 
          : "bg-white border-gray-200 hover:bg-blue-50 hover:shadow-md"
      }`}
    >
      <Calendar className="w-6 h-6 md:w-7 md:h-7" />
      <span className="font-semibold text-sm md:text-base text-center">Property Visit Requests</span>
    </TabsTrigger>

    <TabsTrigger
      value="auction-hold"
      className={`flex flex-col items-center gap-2 p-4 md:p-5 rounded-md border shadow-sm transition-all duration-200 cursor-pointer ${
        activeTab === "auction-hold" 
          ? "bg-[#0056D2] text-white border-[#0056D2]" 
          : "bg-white border-gray-200 hover:bg-blue-50 hover:shadow-md"
      }`}
    >
      <CheckCircle className="w-6 h-6 md:w-7 md:h-7" />
      <span className="font-semibold text-sm md:text-base text-center">Auction Hold & Confirmation</span>
    </TabsTrigger>

    <TabsTrigger
      value="urgent-visits"
      className={`flex flex-col items-center gap-2 p-4 md:p-5 rounded-md border shadow-sm transition-all duration-200 cursor-pointer ${
        activeTab === "urgent-visits" 
          ? "bg-[#0056D2] text-white border-[#0056D2]" 
          : "bg-white border-gray-200 hover:bg-blue-50 hover:shadow-md"
      }`}
    >
      <Zap className="w-6 h-6 md:w-7 md:h-7" />
      <span className="font-semibold text-sm md:text-base text-center">Urgent / Flash Sale Visits</span>
    </TabsTrigger>
  </TabsList>

  <TabsContent value="property-visits" className="mt-6">
    <PropertyVisitRequests />
  </TabsContent>

  <TabsContent value="auction-hold" className="mt-6">
    <AuctionHoldConfirmation />
  </TabsContent>

  <TabsContent value="urgent-visits" className="mt-6">
    <UrgentFlashSaleVisits />
  </TabsContent>
</Tabs>

    </div>
  );
}