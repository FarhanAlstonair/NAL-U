import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Home, Users, Building, FileText, Shield, TrendingUp, 
  BarChart3, Settings, Bell, Search, ChevronDown,
  UserCheck, AlertTriangle, IndianRupee, Eye,
  CheckCircle, XCircle, Clock, MapPin, Filter,
  BookOpen, Globe, LifeBuoy, Activity, ShieldCheck,
  Plus, Download, Bookmark, Star, Mail, Maximize2,
  Flag, AlertTriangle as FlagIcon, Image as ImageIcon, DollarSign,
  ChevronLeft, ChevronRight, Grid3X3, ClipboardList, 
  Gavel, Calendar, Scale, CreditCard, MessageSquare,
  PieChart, BarChart, LineChart, TrendingDown, Zap,
  Target, ShieldAlert, FileCheck, FileX, FileClock,
  DollarSign as DollarIcon, CreditCard as CardIcon,
  Smartphone, Monitor, Database, Server, AlertCircle,
  CheckCircle2,   Clock2, UserPlus,
  UserMinus, UserCheck2, Camera, Video,
  Send, MessageCircle, Phone, Mail as EmailIcon,
  Globe2, Map, Brain, Bot, Headphones, Gauge, Thermometer, Wifi, WifiOff
} from "lucide-react";

export function AdminDashboard() {
  const [adminName, setAdminName] = useState("");
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [selectedProperties, setSelectedProperties] = useState<number[]>([]);
  const [showFraudAlerts, setShowFraudAlerts] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    status: ''
  });
  const navigate = useNavigate();

  // Enhanced property data with fraud detection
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
      marketPrice: 1700000, // 50% below market - fraud alert
      status: "Suspicious",
      category: "Suspicious",
      datePosted: "2023-11-05",
      image: "/api/placeholder/300/200",
      isSuspicious: true,
      isDuplicate: false,
      description: "Commercial office space for rent"
    },
    {
      id: 4,
      title: "Lakeside Plot for Sale",
      owner: "Alice Brown",
      city: "Miami",
      price: 450000,
      marketPrice: 500000,
      status: "Expired",
      category: "Expired",
      datePosted: "2023-09-15",
      image: "/api/placeholder/300/200",
      isSuspicious: false,
      isDuplicate: true, // Duplicate description
      description: "Beautiful luxury apartment in downtown" // Same as property 1
    },
    {
      id: 5,
      title: "Cozy Studio Apartment",
      owner: "Bob White",
      city: "San Francisco",
      price: 700000,
      marketPrice: 750000,
      status: "Sold",
      category: "Sold",
      datePosted: "2023-10-01",
      image: "/api/placeholder/300/200",
      isSuspicious: false,
      isDuplicate: false,
      description: "Cozy studio in prime location"
    }
  ];

  const handleBulkAction = (action) => {
    if (selectedProperties.length === 0) {
      alert('Please select properties first');
      return;
    }
    console.log(`Bulk ${action} for properties:`, selectedProperties);
    alert(`Bulk ${action} applied to ${selectedProperties.length} properties`);
    // Implement bulk action logic
  };

  const handlePropertyAction = (propertyId, action) => {
    console.log(`${action} property ${propertyId}`);
    alert(`Property ${propertyId} ${action}ed successfully`);
    // Implement individual property action logic
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
    alert('Filters applied successfully');
    // Implement filter logic
  };

  const handleClearFilters = () => {
    setFilters({city: '', type: '', minPrice: '', maxPrice: '', status: ''});
    alert('Filters cleared');
  };

  const handleDownloadReport = () => {
    console.log('Downloading report...');
    alert('Report download started');
    // Implement download logic
  };

  const handleAddNewProperty = () => {
    console.log('Adding new property...');
    alert('Opening add property form...');
    // Implement add property logic
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-[#0056D2] text-white';
      case 'Suspicious': return 'bg-red-100 text-red-800';
      case 'Expired': return 'bg-gray-100 text-gray-800';
      case 'Sold': return 'bg-purple-600 text-white';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isFraudDetected = (property) => {
    return property.isSuspicious || property.isDuplicate || (property.price < property.marketPrice * 0.5);
  };

  // Navigation menu items
  const navigationItems = [
    { id: "Dashboard", label: "Dashboard Overview", icon: Grid3X3, active: true },
    { id: "UserManagement", label: "User Management", icon: Users, active: false },
    { id: "PropertyManagement", label: "Property Management", icon: Building, active: false },
    { id: "DocumentVerification", label: "Document Verification", icon: ClipboardList, active: false },
    { id: "FinancialsPayments", label: "Financials & Payments", icon: CreditCard, active: false },
    { id: "CampaignsPromotions", label: "Campaigns & Promotions", icon: TrendingUp, active: false },
    { id: "ReportsAnalytics", label: "Reports & Analytics", icon: BarChart3, active: false },
    { id: "ContentCMS", label: "Content & CMS", icon: FileText, active: false },
    { id: "SecurityAudit", label: "Security & Audit", icon: Shield, active: false },
    { id: "MarketAIInsights", label: "Market & AI Insights", icon: Globe, active: false },
    { id: "SupportTickets", label: "Support & Tickets", icon: LifeBuoy, active: false },
    { id: "SystemHealth", label: "System Health", icon: Activity, active: false }
  ];

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    const name = localStorage.getItem("adminName");
    
    if (!isLoggedIn) {
      navigate("/admin");
      return;
    }
    
    setAdminName(name || "Admin");
  }, [navigate]);

  const sidebarItems = [
      { icon: Home, label: "Dashboard", key: "Dashboard" },
      { icon: Users, label: "User Management", key: "User Management" },
      { icon: Building, label: "Property Management", key: "Property Management" },
      { icon: FileText, label: "Documents Verification", key: "Documents Verification" },
      { icon: Shield, label: "Financial & Payments", key: "Financial & Payments" },
      { icon: TrendingUp, label: "Campaigns & Promotions", key: "Campaigns & Promotions" },
      { icon: BarChart3, label: "Reports & Analytics", key: "Reports & Analytics" },
      { icon: BookOpen, label: "Content & CMS", key: "Content & CMS" },
      { icon: Globe, label: "Market & AI Insights", key: "Market & AI Insights" },
      { icon: LifeBuoy, label: "Support & Tickets", key: "Support & Tickets" },
      { icon: Activity, label: "System Health", key: "System Health" },
      { icon: ShieldCheck, label: "Security & Audit", key: "Security & Audit" }
    ];
  

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminName");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Collapsible Sidebar */}
      <div className={`bg-white shadow-sm border-r transition-all duration-300 ${
        isSidebarCollapsed ? 'w-16' : 'w-72'
      }`}>
        <div className="p-6">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg p-1 shadow-sm border">
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 rounded flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white font-bold text-lg transform -rotate-12">NAL</div>
                  </div>
                  <div className="absolute bottom-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">New Age Land</h1>
                <p className="text-xs text-gray-600">Admin Panel</p>
              </div>
            </div>
          )}
        </div>
        
        <nav className="px-2 space-y-1">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors group relative ${
                  isActive
                    ? "bg-[#0056D2] text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:text-[#0056D2]"
                }`}
                title={isSidebarCollapsed ? item.label : ""}
              >
                <IconComponent className={`w-5 h-5 ${isSidebarCollapsed ? 'mx-auto' : 'mr-3'}`} />
                {!isSidebarCollapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
                {isActive && !isSidebarCollapsed && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#00BFA6] rounded-l"></div>
                )}
              </button>
            );
          })}
        </nav>



        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute top-1/2 -right-3 w-6 h-6 bg-[#0056D2] hover:bg-[#0041A3] rounded-full flex items-center justify-center transition-colors z-10 shadow-sm"
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="w-4 h-4 text-white" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-white" />
          )}
        </button>
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${
        isSidebarCollapsed ? 'ml-0' : 'ml-0'
      }`}>




         {/* Main Content */}
         <main className="p-6">
           {activeSection === "Dashboard" && (
            <>
          {/* Overview Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Active Users</p>
                    <p className="text-2xl font-bold">1,247</p>
                    <p className="text-xs text-green-600">+12% from last month</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Properties Listed</p>
                    <p className="text-2xl font-bold">3,456</p>
                    <p className="text-xs text-green-600">+8% from last month</p>
                  </div>
                  <Building className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Verified Documents</p>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-xs text-green-600">+2% from last month</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Leads Generated</p>
                    <p className="text-2xl font-bold">892</p>
                    <p className="text-xs text-green-600">+15% from last month</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Revenue This Month</p>
                    <p className="text-2xl font-bold">₹2.4L</p>
                    <p className="text-xs text-green-600">+18% from last month</p>
                  </div>
                  <IndianRupee className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* System Alerts Panel */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Fraud Alert</p>
                    <p className="text-xs text-gray-600">Suspicious activity detected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Compliance Warning</p>
                    <p className="text-xs text-gray-600">RERA documents pending</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">System Maintenance</p>
                    <p className="text-xs text-gray-600">Scheduled for tonight</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User & Role Management */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>User Management</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Input placeholder="Search users..." className="w-48" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserCheck className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Amit Singh</p>
                        <p className="text-sm text-gray-600">Agent • KYC Verified</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <UserCheck className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Priya Sharma</p>
                        <p className="text-sm text-gray-600">Buyer • KYC Pending</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Pending</Badge>
                      <Button variant="outline" size="sm">Approve</Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <UserCheck className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">Rajesh Kumar</p>
                        <p className="text-sm text-gray-600">Seller • KYC Verified</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Property Listings Oversight */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Property Listings Oversight</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    Heatmap
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div>
                      <p className="font-medium">Luxury Villa in Gurgaon</p>
                      <p className="text-sm text-gray-600">ID: #P001 • Gurgaon • Amit Singh</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">Views: 234</span>
                        <span className="text-xs text-gray-500">Leads: 12</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                    <Button variant="outline" size="sm">
                      <CheckCircle className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div>
                      <p className="font-medium">Modern Apartment in Mumbai</p>
                      <p className="text-sm text-gray-600">ID: #P002 • Mumbai • Priya Sharma</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">Views: 156</span>
                        <span className="text-xs text-gray-500">Leads: 8</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    <Button variant="outline" size="sm">
                      <CheckCircle className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Verification & Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Verification Queue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Sale Deed - Property #P001</p>
                        <p className="text-sm text-gray-600">Submitted 2 hours ago</p>
                      </div>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      <Clock className="w-3 h-3 mr-1" />
                      In Review
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="font-medium">EC Certificate - Property #P002</p>
                        <p className="text-sm text-gray-600">Submitted 1 day ago</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">User Growth</span>
                    <span className="text-sm font-medium text-green-600">+12%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Property Listings</span>
                    <span className="text-sm font-medium text-blue-600">+8%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '68%'}}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Revenue Growth</span>
                    <span className="text-sm font-medium text-purple-600">+18%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '82%'}}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          </>
          )}

          {activeSection === "PropertyManagement" && (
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

              {/* Filter and Lifecycle Section - Side by Side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Filter Properties Section - Left */}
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
                          <option value="Miami">Miami</option>
                          <option value="San Francisco">San Francisco</option>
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
                          <option value="Plot">Plot</option>
                          <option value="Studio">Studio</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-medium text-gray-700">Min Price</label>
                        <Input 
                          placeholder="Min" 
                          value={filters.minPrice}
                          onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                          className="p-1.5 text-xs" 
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-700">Max Price</label>
                        <Input 
                          placeholder="Max" 
                          value={filters.maxPrice}
                          onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                          className="p-1.5 text-xs" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700">Status</label>
                      <select 
                        value={filters.status}
                        onChange={(e) => setFilters({...filters, status: e.target.value})}
                        className="w-full p-1.5 border border-gray-300 rounded text-xs"
                      >
                        <option value="">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Pending">Pending</option>
                        <option value="Suspicious">Suspicious</option>
                        <option value="Expired">Expired</option>
                        <option value="Sold">Sold</option>
                      </select>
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

                {/* Property Lifecycle Section - Right */}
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
                      <div className="text-[#00BFA6] text-xs">→</div>
                      <button className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs font-medium">Expired</button>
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
                        <FlagIcon className="w-4 h-4" />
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
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-6 px-2 text-xs text-[#0056D2] border-[#0056D2] hover:bg-[#0056D2] hover:text-white"
                              onClick={() => handlePropertyAction(property.id, 'reject')}
                            >
                              <XCircle className="w-3 h-3 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Property Listings Section */}
              <Card className="shadow-sm border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold text-gray-800">Property Listings (5)</CardTitle>
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleAddNewProperty}
                        variant="outline" 
                        size="sm" 
                        className="text-gray-700 border-gray-400 hover:bg-gray-50 h-8 text-xs font-medium"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add New Property
                      </Button>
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
                      <Button 
                        onClick={handleDownloadReport}
                        variant="outline" 
                        size="sm" 
                        className="text-gray-700 border-gray-400 hover:bg-gray-50 h-8 text-xs font-medium"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Download Report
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
                          <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Urgent/Premium</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-800 text-sm">Date Posted</th>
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
                              <div className="group relative">
                                <div className="font-medium text-gray-900 text-sm cursor-pointer hover:text-blue-600">
                                  {property.title}
                                </div>
                                {/* Hover Preview */}
                                <div className="absolute left-0 top-full z-10 hidden group-hover:block bg-white border border-gray-200 rounded-lg shadow-lg p-3 w-64">
                                  <div className="flex items-center gap-2 mb-2">
                                    <ImageIcon className="w-4 h-4 text-gray-500" />
                                    <span className="text-xs text-gray-600">Property Preview</span>
                                  </div>
                                  <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center">
                                    <ImageIcon className="w-8 h-8 text-gray-400" />
                                  </div>
                                  <p className="text-xs text-gray-600 mb-1">{property.description}</p>
                                  <div className="flex items-center gap-2 text-xs">
                                    <DollarSign className="w-3 h-3 text-green-600" />
                                    <span className="text-green-600 font-medium">${property.price.toLocaleString()}</span>
                                    <span className="text-gray-500">vs ${property.marketPrice.toLocaleString()} market</span>
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-700 text-sm">{property.owner}</td>
                            <td className="py-3 px-4 text-gray-700 text-sm">{property.city}</td>
                            <td className="py-3 px-4">
                              <div className="flex flex-col">
                                <span className={`font-semibold text-sm ${
                                  property.price < property.marketPrice * 0.5 ? 'text-red-600' : 'text-gray-900'
                                }`}>
                                  ${property.price.toLocaleString()}
                                </span>
                                {property.price < property.marketPrice * 0.5 && (
                                  <span className="text-xs text-red-500">50% below market</span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <Badge className={`${getStatusColor(property.status)} text-xs font-medium px-2 py-1`}>
                                {property.status}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              {property.category === 'Urgent' && (
                                <Badge className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1">Urgent</Badge>
                              )}
                              {property.category === 'Premium' && (
                                <Badge className="bg-yellow-500 text-white text-xs font-medium px-2 py-1">Premium</Badge>
                              )}
                              {property.category === 'Suspicious' && (
                                <Badge className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1">Suspicious</Badge>
                              )}
                              {property.category === 'Expired' && (
                                <span className="text-gray-800 text-sm font-medium">Expired</span>
                              )}
                              {property.category === 'Sold' && (
                                <span className="text-gray-800 text-sm font-medium">Sold</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-gray-700 text-sm">{property.datePosted}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-1">
                                {property.status === 'Pending' && (
                                  <>
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="w-8 h-8 p-0 text-green-500 hover:bg-green-50 border border-green-500 rounded"
                                      onClick={() => handlePropertyAction(property.id, 'approve')}
                                      title="Approve"
                                    >
                                      <CheckCircle className="w-4 h-4" />
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="w-8 h-8 p-0 text-red-500 hover:bg-red-50 border border-red-500 rounded"
                                      onClick={() => handlePropertyAction(property.id, 'reject')}
                                      title="Reject"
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
                                  title="Flag as Suspicious"
                                >
                                  <Flag className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="w-8 h-8 p-0 hover:bg-gray-100 border border-gray-300 rounded"
                                  title="Bookmark"
                                >
                                  <Bookmark className="w-4 h-4 text-gray-700" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-t border-gray-200">
                    <div className="text-xs text-gray-600">Showing 1-5 of 5 properties</div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="text-gray-600 border-gray-300 h-7 text-xs">Previous</Button>
                      <Button variant="outline" size="sm" className="text-gray-600 border-gray-300 h-7 text-xs">Next</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
                     )}

           {activeSection === "UserManagement" && (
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
                       <UserCheck2 className="w-8 h-8 text-purple-500" />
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
           )}

           {activeSection === "DocumentVerification" && (
             <div className="space-y-6">
               {/* Document Verification Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Document Verification Oversight</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Report
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Pending Docs</p>
                         <p className="text-2xl font-bold text-yellow-600">156</p>
                       </div>
                       <FileClock className="w-8 h-8 text-yellow-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Approved Docs</p>
                         <p className="text-2xl font-bold text-green-600">2,847</p>
                       </div>
                       <FileCheck className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Rejected Docs</p>
                         <p className="text-2xl font-bold text-red-600">89</p>
                       </div>
                       <FileX className="w-8 h-8 text-red-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Escalations</p>
                         <p className="text-2xl font-bold text-orange-600">23</p>
                       </div>
                       <ShieldAlert className="w-8 h-8 text-orange-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Alert Banner */}
               <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                 <div className="flex items-center">
                   <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                   <p className="text-yellow-800 font-medium">
                     20% of documents pending more than 48 hours
                   </p>
                 </div>
               </div>

               {/* Document Queue Table */}
               <Card>
                 <CardHeader>
                   <CardTitle>Document Verification Queue</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doc Type</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Upload Date</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Doe</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">#P001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Sale Deed</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm" className="text-green-600">Approve</Button>
                               <Button variant="ghost" size="sm" className="text-red-600">Reject</Button>
                               <Button variant="ghost" size="sm" className="text-orange-600">Flag</Button>
                             </div>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Jane Smith</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">#P002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Khata</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-19</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Approved</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <Button variant="ghost" size="sm">View</Button>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "FinancialsPayments" && (
             <div className="space-y-6">
               {/* Financial Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Financial & Payment Management</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Report
                   </Button>
                 </div>
               </div>

               {/* Revenue Summary Cards */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Ads Revenue</p>
                         <p className="text-2xl font-bold text-blue-600">₹8.2L</p>
                       </div>
                       <TrendingUp className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Featured Revenue</p>
                         <p className="text-2xl font-bold text-green-600">₹3.1L</p>
                       </div>
                       <Star className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Booking Fees</p>
                         <p className="text-2xl font-bold text-purple-600">₹1.2L</p>
                       </div>
                       <Calendar className="w-8 h-8 text-purple-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Total Commission</p>
                         <p className="text-2xl font-bold text-orange-600">₹12.5L</p>
                       </div>
                       <Scale className="w-8 h-8 text-orange-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Transactions Table */}
               <Card>
                 <CardHeader>
                   <CardTitle>Recent Transactions</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#TXN001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Doe</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">₹25,000</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">UPI</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Success</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <Button variant="ghost" size="sm">View Details</Button>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#TXN002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Jane Smith</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">₹15,000</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Card</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-19</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm" className="text-green-600">Approve</Button>
                               <Button variant="ghost" size="sm" className="text-red-600">Reject</Button>
                             </div>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "SystemHealth" && (
             <div className="space-y-6">
               {/* System Health Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">System Health & Performance</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Zap className="w-4 h-4 mr-1" />
                     Auto-refresh: 30s
                   </Button>
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Logs
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Server Uptime</p>
                         <p className="text-2xl font-bold text-green-600">99.9%</p>
                       </div>
                       <Server className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Avg Response Time</p>
                         <p className="text-2xl font-bold text-blue-600">245ms</p>
                       </div>
                       <Gauge className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Error Rate</p>
                         <p className="text-2xl font-bold text-red-600">0.1%</p>
                       </div>
                       <AlertCircle className="w-8 h-8 text-red-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Active APIs</p>
                         <p className="text-2xl font-bold text-purple-600">24</p>
                       </div>
                       <Database className="w-8 h-8 text-purple-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Service Status */}
               <Card>
                 <CardHeader>
                   <CardTitle>Service Status</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-3">
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                         <span className="font-medium">Search API</span>
                       </div>
                       <Badge className="bg-green-100 text-green-800">Operational</Badge>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                         <span className="font-medium">Payment API</span>
                       </div>
                       <Badge className="bg-green-100 text-green-800">Operational</Badge>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                         <span className="font-medium">Chatbot API</span>
                       </div>
                       <Badge className="bg-yellow-100 text-yellow-800">Degraded</Badge>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                         <span className="font-medium">Recommendation Engine</span>
                       </div>
                       <Badge className="bg-green-100 text-green-800">Operational</Badge>
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Performance Charts */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                   <CardHeader>
                     <CardTitle>API Latency (Last 24 Hours)</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <LineChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardHeader>
                     <CardTitle>Error Trends by Service</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <BarChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
               </div>
             </div>
           )}

           {activeSection === "SupportTickets" && (
             <div className="space-y-6">
               {/* Support Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Support & Escalation Handling</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Report
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Avg Resolution Time</p>
                         <p className="text-2xl font-bold text-blue-600">4.2h</p>
                       </div>
                       <Clock className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Total Open Tickets</p>
                         <p className="text-2xl font-bold text-yellow-600">67</p>
                       </div>
                       <MessageSquare className="w-8 h-8 text-yellow-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Escalation Rate</p>
                         <p className="text-2xl font-bold text-red-600">12%</p>
                       </div>
                       <TrendingUp className="w-8 h-8 text-red-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Tickets Table */}
               <Card>
                 <CardHeader>
                   <CardTitle>Support Tickets</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Query Type</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created Date</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr className="bg-red-50">
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#T001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Doe</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Payment</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-red-100 text-red-800">High</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-yellow-100 text-yellow-800">Escalated</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Admin Team</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm">View</Button>
                               <Button variant="ghost" size="sm">Reassign</Button>
                             </div>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#T002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Jane Smith</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Property</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-blue-100 text-blue-800">Open</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Support Team</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-19</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm">View</Button>
                               <Button variant="ghost" size="sm">Assign</Button>
                             </div>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "ContentCMS" && (
             <div className="space-y-6">
               {/* Content Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Content & CMS Management</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Content
                   </Button>
                 </div>
               </div>

               {/* Content Tabs */}
               <div className="border-b border-gray-200">
                 <nav className="-mb-px flex space-x-8">
                   <button className="border-b-2 border-[#0056D2] py-2 px-1 text-sm font-medium text-[#0056D2]">
                     FAQs
                   </button>
                   <button className="border-b-2 border-transparent py-2 px-1 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                     Policies
                   </button>
                   <button className="border-b-2 border-transparent py-2 px-1 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                     Testimonials
                   </button>
                   <button className="border-b-2 border-transparent py-2 px-1 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
                     Blogs
                   </button>
                 </nav>
               </div>

               {/* FAQs Content */}
               <Card>
                 <CardHeader>
                   <div className="flex items-center justify-between">
                     <CardTitle>Frequently Asked Questions</CardTitle>
                     <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3]">
                       <Plus className="w-4 h-4 mr-1" />
                       Add New FAQ
                     </Button>
                   </div>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 border rounded-lg">
                       <div>
                         <h3 className="font-medium text-gray-900">How do I list my property?</h3>
                         <p className="text-sm text-gray-600">Step-by-step guide for property listing</p>
                       </div>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-green-100 text-green-800">Published</Badge>
                         <Button variant="ghost" size="sm">Edit</Button>
                         <Button variant="ghost" size="sm" className="text-red-600">Unpublish</Button>
                       </div>
                     </div>
                     <div className="flex items-center justify-between p-4 border rounded-lg">
                       <div>
                         <h3 className="font-medium text-gray-900">What documents are required?</h3>
                         <p className="text-sm text-gray-600">Complete list of required documents</p>
                       </div>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-gray-100 text-gray-800">Draft</Badge>
                         <Button variant="ghost" size="sm">Edit</Button>
                         <Button variant="ghost" size="sm" className="text-green-600">Publish</Button>
                       </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Testimonials Section */}
               <Card>
                 <CardHeader>
                   <div className="flex items-center justify-between">
                     <CardTitle>Success Stories & Testimonials</CardTitle>
                     <Button size="sm" className="bg-[#0056D2] hover:bg-[#0041A3]">
                       <Plus className="w-4 h-4 mr-1" />
                       Add New Story
                     </Button>
                   </div>
                 </CardHeader>
                 <CardContent>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="border rounded-lg p-4">
                       <div className="flex items-center gap-3 mb-3">
                         <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                         <div>
                           <h4 className="font-medium text-gray-900">Amit Singh</h4>
                           <p className="text-sm text-gray-600">Property Seller</p>
                         </div>
                       </div>
                       <p className="text-gray-700 text-sm mb-3">
                         "Sold my property in just 2 weeks through New Age Land. Excellent service!"
                       </p>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-green-100 text-green-800">Published</Badge>
                         <Button variant="ghost" size="sm">Edit</Button>
                       </div>
                     </div>
                     <div className="border rounded-lg p-4">
                       <div className="flex items-center gap-3 mb-3">
                         <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                         <div>
                           <h4 className="font-medium text-gray-900">Priya Sharma</h4>
                           <p className="text-sm text-gray-600">Property Buyer</p>
                         </div>
                       </div>
                       <p className="text-gray-700 text-sm mb-3">
                         "Found my dream home with great support from the team."
                       </p>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-green-100 text-green-800">Published</Badge>
                         <Button variant="ghost" size="sm">Edit</Button>
                       </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "NotificationsCommunication" && (
             <div className="space-y-6">
               {/* Contact Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Contact & Communication</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Logs
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Notifications Sent</p>
                         <p className="text-2xl font-bold text-blue-600">15,847</p>
                       </div>
                       <Send className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Open Rate %</p>
                         <p className="text-2xl font-bold text-green-600">78%</p>
                       </div>
                       <TrendingUp className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">SMS Delivery Rate</p>
                         <p className="text-2xl font-bold text-purple-600">95%</p>
                       </div>
                       <Phone className="w-8 h-8 text-purple-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Email Bounce Rate</p>
                         <p className="text-2xl font-bold text-red-600">2.3%</p>
                       </div>
                       <EmailIcon className="w-8 h-8 text-red-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Send Notification Form */}
               <Card>
                 <CardHeader>
                   <CardTitle>Send New Notification</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                   <div>
                     <label className="text-sm font-medium text-gray-700">Title</label>
                     <Input placeholder="Enter notification title" className="mt-1" />
                   </div>
                   <div>
                     <label className="text-sm font-medium text-gray-700">Message</label>
                     <textarea 
                       placeholder="Enter notification message" 
                       className="w-full mt-1 p-3 border border-gray-300 rounded-md resize-none"
                       rows={4}
                     />
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="text-sm font-medium text-gray-700">Target Audience</label>
                       <select className="w-full mt-1 p-2 border border-gray-300 rounded-md">
                         <option value="all">All Users</option>
                         <option value="buyers">Buyers Only</option>
                         <option value="sellers">Sellers Only</option>
                         <option value="agents">Agents Only</option>
                       </select>
                     </div>
                     <div>
                       <label className="text-sm font-medium text-gray-700">Channel</label>
                       <select className="w-full mt-1 p-2 border border-gray-300 rounded-md">
                         <option value="push">App Push</option>
                         <option value="email">Email</option>
                         <option value="sms">SMS</option>
                         <option value="whatsapp">WhatsApp</option>
                       </select>
                     </div>
                   </div>
                   <div className="flex gap-2">
                     <Button className="bg-[#0056D2] hover:bg-[#0041A3]">
                       <Send className="w-4 h-4 mr-1" />
                       Send Notification
                     </Button>
                     <Button variant="outline">Preview</Button>
                   </div>
                 </CardContent>
               </Card>

               {/* Notification Logs */}
               <Card>
                 <CardHeader>
                   <CardTitle>Notification Logs</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Audience</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Channel</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#N001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">New Feature Launch</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">All Users</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Push</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Sent</Badge>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#N002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">KYC Reminder</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Sellers</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Email</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-19</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-red-100 text-red-800">Failed</Badge>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "SecurityAudit" && (
             <div className="space-y-6">
               {/* Security Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Security & Audit</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Logs
                   </Button>
                 </div>
               </div>

               {/* Security Health Meter */}
               <Card>
                 <CardHeader>
                   <CardTitle>Security Health Score</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="text-center">
                     <div className="w-32 h-32 mx-auto mb-4 relative">
                       <div className="w-full h-full rounded-full border-8 border-gray-200 flex items-center justify-center">
                         <span className="text-3xl font-bold text-green-600">95%</span>
                       </div>
                       <div className="absolute inset-0 rounded-full border-8 border-green-500" style={{clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)'}}></div>
                     </div>
                     <p className="text-green-600 font-medium">Excellent Security Status</p>
                   </div>
                 </CardContent>
               </Card>

               {/* Audit Logs Table */}
               <Card>
                 <CardHeader>
                   <CardTitle>Audit Logs</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Log ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User/Admin</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entity Affected</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#A001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">admin@nal.com</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">User Role Updated</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">User #U001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20 14:30</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">192.168.1.100</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Success</Badge>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#A002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">finance@nal.com</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Payment Approved</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Transaction #TXN001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">2024-01-20 13:45</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">192.168.1.101</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Success</Badge>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>

               {/* Suspicious Activity Alerts */}
               <Card>
                 <CardHeader>
                   <CardTitle>Suspicious Activity Alerts</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-3">
                     <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                       <AlertTriangle className="w-5 h-5 text-red-600" />
                       <div className="flex-1">
                         <p className="text-sm font-medium text-red-800">Multiple Failed Logins</p>
                         <p className="text-xs text-red-600">User ID #U005 - 5 failed attempts in 10 minutes</p>
                       </div>
                       <Button variant="outline" size="sm" className="text-red-600 border-red-300">Investigate</Button>
                     </div>
                     <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                       <AlertTriangle className="w-5 h-5 text-yellow-600" />
                       <div className="flex-1">
                         <p className="text-sm font-medium text-yellow-800">Unusual IP Location</p>
                         <p className="text-xs text-yellow-600">Admin login from new location: Singapore</p>
                       </div>
                       <Button variant="outline" size="sm" className="text-yellow-600 border-yellow-300">Verify</Button>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "MarketAIInsights" && (
             <div className="space-y-6">
               {/* Market Insights Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Market & AI Insights</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Insights
                   </Button>
                 </div>
               </div>

               {/* AI Insights Card */}
               <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
                 <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                     <Brain className="w-5 h-5 text-blue-600" />
                     AI Market Insights
                   </CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-3">
                     <div className="p-3 bg-white rounded-lg border border-blue-200">
                       <p className="text-sm text-gray-700">
                         <span className="font-medium text-green-600">Whitefield demand +23%</span> in 30 days, 
                         <span className="font-medium text-red-600"> Koramangala supply down 12%</span>
                       </p>
                     </div>
                     <div className="p-3 bg-white rounded-lg border border-blue-200">
                       <p className="text-sm text-gray-700">
                         <span className="font-medium text-purple-600">Premium segment growth</span> shows 18% increase 
                         in luxury property inquiries
                       </p>
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Market Heatmap */}
               <Card>
                 <CardHeader>
                   <CardTitle>Market Demand Heatmap</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="h-96 flex items-center justify-center bg-gray-50 rounded border-2 border-dashed border-gray-300">
                     <div className="text-center">
                       <Map className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                       <p className="text-gray-500">Google Maps Integration with Heatmap Overlay</p>
                       <p className="text-sm text-gray-400">Showing demand intensity across cities/localities</p>
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Market Analytics */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                   <CardHeader>
                     <CardTitle>Locality Performance</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <BarChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardHeader>
                     <CardTitle>Pricing Trendline (6-12 months)</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <LineChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* AI Control Panel */}
               <Card>
                 <CardHeader>
                   <CardTitle>AI Recommendation Control</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="space-y-4">
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <Users className="w-5 h-5 text-blue-500" />
                         <span className="font-medium">Buyer Recommendations</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                         <Button variant="outline" size="sm">Configure</Button>
                       </div>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <TrendingUp className="w-5 h-5 text-green-500" />
                         <span className="font-medium">Seller Pricing Suggestions</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                         <Button variant="outline" size="sm">Configure</Button>
                       </div>
                     </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                       <div className="flex items-center gap-3">
                         <Target className="w-5 h-5 text-purple-500" />
                         <span className="font-medium">Agent Lead Suggestions</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <Badge className="bg-yellow-100 text-yellow-800">Limited</Badge>
                         <Button variant="outline" size="sm">Configure</Button>
                       </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "CampaignsPromotions" && (
             <div className="space-y-6">
               {/* Campaigns Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Campaigns & Promotions Control</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Report
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Active Campaigns</p>
                         <p className="text-2xl font-bold text-blue-600">24</p>
                       </div>
                       <Target className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Campaign Revenue</p>
                         <p className="text-2xl font-bold text-green-600">₹8.5L</p>
                       </div>
                       <TrendingUp className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Pending Requests</p>
                         <p className="text-2xl font-bold text-yellow-600">12</p>
                       </div>
                       <Clock className="w-8 h-8 text-yellow-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Campaigns Table */}
               <Card>
                 <CardHeader>
                   <CardTitle>Active Campaigns</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="overflow-x-auto">
                     <table className="w-full">
                       <thead className="bg-gray-50">
                         <tr>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign ID</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign Type</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount Paid</th>
                           <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                         </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#C001</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Luxury Villa Owner</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Boost</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">7 days</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-green-100 text-green-800">Active</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">₹25,000</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm">Preview</Button>
                               <Button variant="ghost" size="sm">Edit</Button>
                             </div>
                           </td>
                         </tr>
                         <tr>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">#C002</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Premium Apartment</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">Banner</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">14 days</td>
                           <td className="px-4 py-4 whitespace-nowrap">
                             <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                           </td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">₹15,000</td>
                           <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                             <div className="flex gap-2">
                               <Button variant="ghost" size="sm" className="text-green-600">Approve</Button>
                               <Button variant="ghost" size="sm" className="text-red-600">Deny</Button>
                             </div>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                 </CardContent>
               </Card>

               {/* Featured Slots Grid */}
               <Card>
                 <CardHeader>
                   <CardTitle>Homepage Ad Slots</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                       <Star className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                       <p className="text-sm font-medium text-gray-600">Hero Banner Slot</p>
                       <p className="text-xs text-gray-500">₹50,000/week</p>
                       <Button variant="outline" size="sm" className="mt-2">Assign Property</Button>
                     </div>
                     <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                       <Star className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                       <p className="text-sm font-medium text-gray-600">Sidebar Slot</p>
                       <p className="text-xs text-gray-500">₹25,000/week</p>
                       <Button variant="outline" size="sm" className="mt-2">Assign Property</Button>
                     </div>
                     <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                       <Star className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                       <p className="text-sm font-medium text-gray-600">Bottom Banner</p>
                       <p className="text-xs text-gray-500">₹30,000/week</p>
                       <Button variant="outline" size="sm" className="mt-2">Assign Property</Button>
                     </div>
                   </div>
                 </CardContent>
               </Card>

               {/* Pricing Configuration */}
               <Card>
                 <CardHeader>
                   <CardTitle>Pricing Configuration</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-4">
                       <div>
                         <label className="text-sm font-medium text-gray-700">Base Price (per day)</label>
                         <Input type="number" placeholder="1000" className="mt-1" />
                       </div>
                       <div>
                         <label className="text-sm font-medium text-gray-700">Boost Multiplier</label>
                         <Input type="number" placeholder="1.5" className="mt-1" />
                       </div>
                       <div>
                         <label className="text-sm font-medium text-gray-700">Seasonal Discount (%)</label>
                         <Input type="number" placeholder="10" className="mt-1" />
                       </div>
                     </div>
                     <div className="space-y-4">
                       <Button className="w-full bg-[#0056D2] hover:bg-[#0041A3]">
                         Save Configuration
                       </Button>
                       <Button variant="outline" className="w-full">
                         Reset to Default
                       </Button>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}

           {activeSection === "ReportsAnalytics" && (
             <div className="space-y-6">
               {/* Reports Header */}
               <div className="flex items-center justify-between">
                 <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                 <div className="flex items-center gap-2">
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export Excel
                   </Button>
                   <Button variant="outline" size="sm">
                     <Download className="w-4 h-4 mr-1" />
                     Export PDF
                   </Button>
                 </div>
               </div>

               {/* KPI Cards */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Active Users</p>
                         <p className="text-2xl font-bold text-blue-600">4,567</p>
                       </div>
                       <Users className="w-8 h-8 text-blue-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Active Listings</p>
                         <p className="text-2xl font-bold text-green-600">2,890</p>
                       </div>
                       <Building className="w-8 h-8 text-green-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Monthly Revenue</p>
                         <p className="text-2xl font-bold text-purple-600">₹12.5L</p>
                       </div>
                       <DollarIcon className="w-8 h-8 text-purple-500" />
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardContent className="p-4">
                     <div className="flex items-center justify-between">
                       <div>
                         <p className="text-sm text-gray-600">Engagement Rate</p>
                         <p className="text-2xl font-bold text-yellow-600">78%</p>
                       </div>
                       <TrendingUp className="w-8 h-8 text-yellow-500" />
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* Charts */}
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <Card>
                   <CardHeader>
                     <CardTitle>Listing Growth Trend</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <LineChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
                 <Card>
                   <CardHeader>
                     <CardTitle>Revenue Breakdown</CardTitle>
                   </CardHeader>
                   <CardContent>
                     <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                       <BarChart className="w-16 h-16 text-gray-400" />
                       <p className="text-gray-500 ml-2">Chart Component</p>
                     </div>
                   </CardContent>
                 </Card>
               </div>

               {/* User Distribution */}
               <Card>
                 <CardHeader>
                   <CardTitle>User Distribution</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                     <PieChart className="w-16 h-16 text-gray-400" />
                     <p className="text-gray-500 ml-2">Chart Component</p>
                   </div>
                 </CardContent>
               </Card>
             </div>
           )}
         </main>

        {/* Footer */}
        <footer className="bg-white border-t px-6 py-4 mt-8">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-4">
              <span>About</span>
              <span>Help</span>
              <span>Contact</span>
              <span>Privacy Policy</span>
              <span>Terms</span>
            </div>
            <p>NAL India – Verified. Trusted. Transparent Real Estate.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}