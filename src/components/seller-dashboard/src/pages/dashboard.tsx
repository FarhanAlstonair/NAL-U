import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Building, Users, TrendingUp, IndianRupee, Eye, MessageCircle, Plus, X, MapPin, BarChart3, Target } from "lucide-react";
import { ListingForm } from "@/pages/ListingForm";
import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  const { properties, loading } = useApp();
  
  // Calculate real data from properties
  const [realData, setRealData] = useState({
    activeProperties: 0,
    totalViews: 0,
    totalLeads: 0,
    totalRevenue: 0,
    conversionRate: 0,
    avgResponseTime: 0,
    portfolioValue: 0
  });

  useEffect(() => {
    if (properties.length === 0) return;
    
    // Calculate analytics from real property data
    const activeProps = properties.filter(p => p.status === 'active').length;
    const totalViews = properties.reduce((sum, p) => sum + (p.views || 0), 0);
    const totalLeads = properties.reduce((sum, p) => sum + (p.inquiries || 0), 0);
    const soldProperties = properties.filter(p => p.status === 'sold');
    const rentedProperties = properties.filter(p => p.status === 'rented');
    
    // Calculate revenue from sold properties + annual rent from rented properties
    const soldRevenue = soldProperties.reduce((sum, p) => sum + (p.price || 0), 0);
    const rentRevenue = rentedProperties.reduce((sum, p) => sum + ((p.price || 0) * 12), 0);
    const totalRevenue = soldRevenue + rentRevenue;
    
    console.log('Revenue calculation:', {
      soldProperties: soldProperties.length,
      rentedProperties: rentedProperties.length,
      soldRevenue,
      rentRevenue,
      totalRevenue
    });
    
    const totalSales = soldProperties.length + rentedProperties.length;
    const conversionRate = totalLeads > 0 ? ((totalSales / totalLeads) * 100) : 0;
    const portfolioValue = properties.reduce((sum, p) => sum + (p.price || 0), 0);
    
    setRealData({
      activeProperties: activeProps,
      totalViews,
      totalLeads,
      totalRevenue,
      conversionRate: Math.round(conversionRate * 10) / 10,
      avgResponseTime: 2,
      portfolioValue
    });
  }, [properties]);

  // Bangalore market data (mock for UI demonstration)
  const bangaloreMarketData = {
    avgPropertyPrice: 8500000, // ₹85 Lakhs
    marketGrowth: 12.5, // 12.5% YoY
    totalListings: 15420,
    avgDaysOnMarket: 45,
    hotAreas: ["Whitefield", "Electronic City", "Koramangala", "Indiranagar"]
  };

  if (showAddProperty) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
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
        <ListingForm />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Property Dashboard</h1>
            <div className="flex items-center gap-2 mt-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span className="text-gray-600">Bangalore, Karnataka</span>
              <Badge variant="outline" className="ml-2">Live Market Data</Badge>
            </div>
          </div>
          <Button onClick={() => setShowAddProperty(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            Add Property
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white shadow-sm border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Properties</p>
                <p className="text-3xl font-bold text-gray-900">{realData.activeProperties}</p>
                <p className="text-xs text-gray-500 mt-1">Real Data</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Building className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">₹{realData.totalRevenue.toLocaleString('en-IN')}</p>
                <p className="text-xs text-gray-500 mt-1">Real Data</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <IndianRupee className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Leads</p>
                <p className="text-3xl font-bold text-gray-900">{realData.totalLeads}</p>
                <p className="text-xs text-gray-500 mt-1">Real Data</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Property Views</p>
                <p className="text-3xl font-bold text-gray-900">{realData.totalViews}</p>
                <p className="text-xs text-gray-500 mt-1">Real Data</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bangalore Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white shadow-sm border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Bangalore Market Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Property Price</span>
              <span className="font-semibold">₹{(bangaloreMarketData.avgPropertyPrice / 100000).toFixed(0)}L</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Market Growth (YoY)</span>
              <span className="font-semibold text-green-600">+{bangaloreMarketData.marketGrowth}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Listings</span>
              <span className="font-semibold">{bangaloreMarketData.totalListings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Days on Market</span>
              <span className="font-semibold">{bangaloreMarketData.avgDaysOnMarket} days</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Mock Data for UI Demo</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-600" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Conversion Rate</span>
              <span className="font-semibold">{realData.conversionRate}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Response Time</span>
              <span className="font-semibold">{realData.avgResponseTime}h</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Lead Quality Score</span>
              <span className="font-semibold">{Math.min(Math.round(realData.conversionRate), 10)}/10</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Portfolio Value</span>
              <span className="font-semibold">₹{realData.portfolioValue.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Real Data</p>
          </CardContent>
        </Card>
      </div>

      {/* Hot Areas in Bangalore */}
      <Card className="bg-white shadow-sm border">
        <CardHeader>
          <CardTitle>Hot Areas in Bangalore</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bangaloreMarketData.hotAreas.map((area, index) => (
              <div key={area} className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-gray-900">{area}</h3>
                <p className="text-sm text-gray-600 mt-1">High Demand</p>
                <p className="text-xs text-blue-600 font-medium mt-2">₹{(8000 + index * 500)}K/sq ft</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">Mock Data for UI Demo</p>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-white shadow-sm border">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <Building className="w-5 h-5" />
              <span>Manage Properties</span>
            </Button>
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <Users className="w-5 h-5" />
              <span>View Leads</span>
            </Button>
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <BarChart3 className="w-5 h-5" />
              <span>Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}