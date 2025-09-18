
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";
import { Building, Users, TrendingUp, DollarSign, Eye, MessageCircle, Award, Plus, ArrowRight, X } from "lucide-react";
import { mockProperties, mockLeads, mockCampaigns } from "../lib/mock-data";
import { Link } from "wouter";
import { ListingForm } from "@/pages/ListingForm";
import { useState } from "react";

export default function Dashboard() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  
  // Calculate metrics from mock data
  const activeProperties = mockProperties.filter(p => p.status === "available").length;
  const totalViews = mockProperties.length * 25; // Mock views calculation
  const totalLeads = mockLeads.length;
  const newLeadsThisWeek = mockLeads.filter(l => l.status === "new").length;
  const activeCampaigns = mockCampaigns.filter(c => c.status === "active").length;
  const totalRevenue = mockProperties.reduce((sum, p) => sum + p.price, 0);

  // If showing add property form, render it
  if (showAddProperty) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add New Property</h1>
            <p className="text-muted-foreground mt-1">Fill in the details to list your property</p>
          </div>
          <Button variant="outline" onClick={() => setShowAddProperty(false)}>
            <X className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
        {/* Listing Form */}
        <ListingForm />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your properties today</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={() => setShowAddProperty(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Property
            </Button>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium text-blue-700">
                Active Properties
                <Building className="w-5 h-5 text-blue-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-800">{activeProperties}</div>
              <p className="text-xs text-blue-600 mt-1">
                <span className="font-medium">{mockProperties.length - activeProperties}</span> pending review
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium text-green-700">
                Total Views
                <Eye className="w-5 h-5 text-green-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-800">{totalViews.toLocaleString()}</div>
              <p className="text-xs text-green-600 mt-1">
                <span className="font-medium">+12%</span> vs last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium text-orange-700">
                New Leads
                <Users className="w-5 h-5 text-orange-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-800">{totalLeads}</div>
              <p className="text-xs text-orange-600 mt-1">
                <span className="font-medium">{newLeadsThisWeek}</span> this week
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium text-purple-700">
                Total Revenue
                <DollarSign className="w-5 h-5 text-purple-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-800">${(totalRevenue / 1000000).toFixed(1)}M</div>
              <p className="text-xs text-purple-600 mt-1">
                portfolio value
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => setShowAddProperty(true)}>
                <Building className="mr-2 h-4 w-4" />
                Add New Property
              </Button>
              <Link href="/seller/dashboard/campaigns">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Create Campaign
                </Button>
              </Link>
              <Link href="/seller/dashboard/leads">
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Check New Leads
                </Button>
              </Link>
              <Link href="/seller/dashboard/analytics">
                <Button variant="outline" className="w-full justify-start">
                  <Award className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Properties */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Properties</CardTitle>
              <Link href="/seller/dashboard/properties">
                <Button variant="link" size="sm">
                  View all <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockProperties.slice(0, 3).map((property) => (
                  <div key={property.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                    <img
                      src={property.image || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                      alt={property.title}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{property.title}</p>
                      <p className="text-xs text-muted-foreground">{Math.floor(Math.random() * 100) + 10} views</p>
                    </div>
                    <Badge variant={property.status === "available" ? "default" : "secondary"}>
                      {property.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Leads */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Leads</CardTitle>
              <Link href="/seller/dashboard/leads">
                <Button variant="link" size="sm">
                  View all <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockLeads.slice(0, 3).map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <div>
                      <p className="text-sm font-medium text-foreground">New inquiry</p>
                      <p className="text-xs text-muted-foreground">Interest level: {Math.floor(Math.random() * 5) + 1}</p>
                    </div>
                    <Badge variant={lead.status === "new" ? "destructive" : "secondary"}>
                      {lead.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Campaigns</span>
                  <span className="font-semibold">{activeCampaigns}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Clicks</span>
                  <span className="font-semibold">{mockCampaigns.reduce((sum, c) => sum + (c.clicks || 0), 0)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Conversion Rate</span>
                  <span className="font-semibold text-green-600">2.4%</span>
                </div>
                <Link href="/seller/dashboard/analytics">
                  <Button variant="outline" className="w-full mt-4">
                    View Detailed Analytics
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Property Status Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { status: "Available", count: activeProperties, color: "text-green-600" },
                  { status: "Pending", count: mockProperties.filter(p => p.status === "pending").length, color: "text-orange-600" },
                  { status: "Sold", count: mockProperties.filter(p => p.status === "sold").length, color: "text-blue-600" },
                ].map((item) => (
                  <div key={item.status} className="flex justify-between items-center">
                    <span className="text-sm">{item.status}</span>
                    <span className={`font-semibold ${item.color}`}>{item.count}</span>
                  </div>
                ))}
                <Link href="/seller/dashboard/properties">
                  <Button variant="outline" className="w-full mt-4">
                    Manage Properties
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
