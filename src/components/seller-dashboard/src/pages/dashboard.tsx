
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

import { Building, Users, TrendingUp, DollarSign, Eye, MessageCircle, Award, Plus, ArrowRight, X, Star, Target, Activity, PieChart, Calendar, Phone, Mail, Zap, AlertTriangle, CheckCircle, Clock, MapPin, BarChart3, TrendingDown } from "lucide-react";
import { mockProperties, mockLeads, mockCampaigns } from "../lib/mock-data";
import { Link } from "wouter";
import { ListingForm } from "@/pages/ListingForm";
import { useState } from "react";

export default function Dashboard() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  
  // Real data from mock properties
  const activeProperties = mockProperties?.length ? mockProperties.filter(p => p.status === "active").length : 0;
  const totalViews = mockProperties?.length ? mockProperties.reduce((sum, p) => sum + (p.views || 0), 0) : 0;
  const totalLeads = mockLeads?.length || 0;
  const hotLeads = mockLeads?.length ? mockLeads.filter(l => l.interestLevel === "high").length : 0;
  const activeCampaigns = mockCampaigns?.length ? mockCampaigns.filter(c => c.status === "active").length : 0;
  const totalRevenue = mockProperties?.length ? mockProperties.reduce((sum, p) => sum + parseFloat(p.price || "0"), 0) : 0;
  const avgDealSize = totalRevenue && mockProperties?.length ? totalRevenue / mockProperties.length : 0;
  const conversionRate = totalLeads > 0 ? ((hotLeads / totalLeads) * 100).toFixed(1) : "0";
  const revenueGrowth = totalRevenue > 0 ? "+18.5%" : "No data yet";
  
  // Indian real estate market intelligence
  const marketData = {
    avgMarketPrice: 8500000, // ₹85 Lakhs average in major cities
    priceChange: 12.3, // Higher growth in Indian market
    daysOnMarket: 45, // Typical for Indian market
    demandScore: 92, // High demand in metro cities
    competitorCount: 234 // More competition in Indian market
  };
  
  // Real pipeline data with fallbacks
  const pipelineData = [
    { stage: "New Inquiries", count: totalLeads || 0, value: totalLeads * 500000 || 0 },
    { stage: "Site Visits", count: Math.floor(totalLeads * 0.6) || 0, value: Math.floor(totalLeads * 0.6) * 600000 || 0 },
    { stage: "Negotiation", count: hotLeads || 0, value: hotLeads * 800000 || 0 },
    { stage: "Token/Booking", count: Math.floor(hotLeads * 0.4) || 0, value: Math.floor(hotLeads * 0.4) * 1000000 || 0 }
  ];
  
  // Indian cities performance
  const topPerformingProperty = mockProperties.length > 0 ? mockProperties[0] : null;
  const recentInquiries = mockLeads.slice(0, 3);
  
  // Revenue analytics in INR
  const monthlyRevenue = [
    { month: "Jan", revenue: 7200000 }, // ₹72 Lakhs
    { month: "Feb", revenue: 6800000 }, // ₹68 Lakhs
    { month: "Mar", revenue: 11500000 }, // ₹1.15 Crores
    { month: "Apr", revenue: 9200000 }, // ₹92 Lakhs
    { month: "May", revenue: 13800000 }, // ₹1.38 Crores
    { month: "Jun", revenue: 15600000 } // ₹1.56 Crores
  ];
  
  // Indian market insights
  const indianMarketInsights = [
    { city: "Mumbai", avgPrice: 15000000, growth: 15.2, hotness: "Very Hot" },
    { city: "Delhi NCR", avgPrice: 12000000, growth: 12.8, hotness: "Hot" },
    { city: "Bangalore", avgPrice: 8500000, growth: 18.5, hotness: "Very Hot" },
    { city: "Pune", avgPrice: 7200000, growth: 14.3, hotness: "Hot" }
  ];

  // If showing add property form, render it
  if (showAddProperty) {
    return (
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground ">Add New Property</h1>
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
        {/* Professional Welcome Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-8 mb-8 shadow-xl border border-slate-700">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2" style={{color: 'black'}}>Welcome back, John Doe!</h1>
              <p className="text-slate-300 text-lg">Property Portfolio Dashboard</p>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2 bg-emerald-600/20 px-4 py-2 rounded-lg border border-emerald-500/30">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-emerald-300 font-medium">Live Data</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-600/20 px-4 py-2 rounded-lg border border-blue-500/30">
                  <Building className="w-4 h-4 text-blue-300" />
                  <span className="text-sm text-blue-300 font-medium">{activeProperties} Active Properties</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => setShowAddProperty(true)} className="bg-[#0056D2] text-white hover:bg-[#0041A3] border-0 shadow-lg font-semibold px-6">
                <Plus className="mr-2 h-4 w-4" />
                Add Property
              </Button>
            </div>
          </div>
        </div>

        {/* Premium Indian Market Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="relative overflow-hidden border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-medium text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {totalRevenue > 0 ? `₹${(totalRevenue / 100000).toFixed(0)}L` : '₹0'}
                  </p>
                  {totalRevenue === 0 && <p className="text-xs text-gray-500 mt-1">Mock Data</p>}
                  <div className="flex items-center mt-2">
                    {totalRevenue > 0 ? (
                      <>
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600 font-semibold">{revenueGrowth}</span>
                      </>
                    ) : (
                      <span className="text-sm text-gray-500 font-medium">Add properties to track growth</span>
                    )}
                  </div>
                </div>
                <div className="p-3 bg-green-100 rounded-xl">
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600"></div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-medium text-sm">Hot Leads</p>
                  <p className="text-3xl font-bold text-gray-900">{hotLeads > 0 ? hotLeads : '0'}</p>
                  {hotLeads === 0 && <p className="text-xs text-gray-500 mt-1">Mock Data</p>}
                  <p className="text-orange-600 font-semibold mt-2">
                    {totalLeads > 0 ? `${conversionRate}% conversion` : 'Mock: 0% conversion'}
                  </p>
                </div>
                <div className="p-3 bg-orange-100 rounded-xl">
                  <Zap className="w-8 h-8 text-orange-600" />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-red-500"></div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-medium text-sm">Avg Deal Size</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {avgDealSize > 0 ? `₹${(avgDealSize / 100000).toFixed(0)}L` : '₹0'}
                  </p>
                  {avgDealSize === 0 && <p className="text-xs text-gray-500 mt-1">Mock Data</p>}
                  <p className="text-purple-600 font-semibold mt-2">Per transaction</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-indigo-600"></div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-medium text-sm">Market Demand</p>
                  <p className="text-3xl font-bold text-gray-900">{marketData.demandScore}</p>
                  <p className="text-blue-600 font-semibold mt-2">Metro Cities</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Activity className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-500"></div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 font-medium text-sm">Active Properties</p>
                  <p className="text-3xl font-bold text-gray-900">{activeProperties || 0}</p>
                  <p className="text-pink-600 font-semibold mt-2">{totalViews.toLocaleString()} views</p>
                </div>
                <div className="p-3 bg-pink-100 rounded-xl">
                  <Building className="w-8 h-8 text-pink-600" />
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 to-rose-500"></div>
            </CardContent>
          </Card>
        </div>

        {/* Premium Lead Pipeline & Indian Market Intelligence */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-xl bg-white">
            <CardHeader className="pb-4 border-b border-gray-100">
              <CardTitle className="flex items-center gap-3 text-xl text-gray-900">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                Sales Pipeline
              </CardTitle>
              <p className="text-gray-600">Track your property inquiries and conversions</p>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {pipelineData.map((stage, index) => (
                  <div key={stage.stage} className="p-4 rounded-xl bg-gray-50 border border-gray-200 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${
                          index === 0 ? 'bg-blue-500' : 
                          index === 1 ? 'bg-green-500' : 
                          index === 2 ? 'bg-orange-500' : 'bg-purple-500'
                        }`}></div>
                        <div>
                          <p className="font-semibold text-gray-900">{stage.stage}</p>
                          <p className="text-gray-600 text-sm">{stage.count} active leads</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-gray-900">
                          {stage.value > 0 ? `₹${(stage.value / 100000).toFixed(1)}L` : '₹0'}
                        </p>
                        {stage.value === 0 && <p className="text-xs text-gray-500">Mock Data</p>}
                        <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                          <div 
                            className={`h-2 rounded-full ${
                              index === 0 ? 'bg-blue-500' : 
                              index === 1 ? 'bg-green-500' : 
                              index === 2 ? 'bg-orange-500' : 'bg-purple-500'
                            }`}
                            style={{ width: `${stage.count > 0 ? (stage.count / Math.max(totalLeads, 1)) * 100 : 0}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Link href="/lead-pipeline">
                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-lg font-semibold" style={{color: 'white', backgroundColor: '#0056D2'}}>
                    <Target className="mr-2 h-4 w-4" />
                    View All Leads
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-white">
            <CardHeader className="pb-4 border-b border-gray-100">
              <CardTitle className="flex items-center gap-3 text-xl text-gray-900">
                <div className="p-2 bg-green-600 rounded-lg">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                Market Analytics
              </CardTitle>
              <p className="text-gray-600">Performance insights for your properties</p>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <p className="text-2xl font-bold text-blue-900">₹{(marketData.avgMarketPrice / 100000).toFixed(0)}L</p>
                    <p className="text-blue-700 text-sm font-medium">Avg Market Price</p>
                    <div className="flex items-center justify-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                      <span className="text-sm text-green-600 font-semibold">+{marketData.priceChange}%</span>
                    </div>
                  </div>
                  <div className="text-center p-4 bg-green-50 border border-green-200 rounded-xl">
                    <p className="text-2xl font-bold text-green-900">{marketData.daysOnMarket}</p>
                    <p className="text-green-700 text-sm font-medium">Days on Market</p>
                    <p className="text-green-600 text-xs mt-1 font-medium">Metro Average</p>
                  </div>
                </div>
                
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-orange-900">Property Performance</span>
                    <span className="text-2xl font-bold text-orange-900">{Math.round((totalViews / Math.max(activeProperties, 1)) / 10)}/10</span>
                  </div>
                  <div className="w-full bg-orange-200 rounded-full h-3">
                    <div 
                      className="bg-orange-600 h-3 rounded-full" 
                      style={{ width: `${Math.min((totalViews / Math.max(activeProperties, 1)) / 10 * 10, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-orange-700 text-sm mt-2 font-medium">Based on views per property</p>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-gray-900">Your Properties by Location</h4>
                  {mockProperties.slice(0, 2).map((property, index) => (
                    <div key={property.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-600" />
                        <span className="font-medium text-sm text-gray-900">{property.location}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm text-gray-900">₹{(parseFloat(property.price) / 100000).toFixed(0)}L</p>
                        <p className="text-xs text-blue-600 font-semibold">{property.views} views</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Link href="/analytics">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white border-0 shadow-lg font-semibold" style={{color: 'white', backgroundColor: '#0056D2'}}>
                    <Activity className="mr-2 h-4 w-4" />
                    View Analytics
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue Analytics & Performance Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-purple-600" />
                Revenue Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">₹{(totalRevenue / 10000000).toFixed(1)}Cr</p>
                    <p className="text-xs text-muted-foreground">Total Revenue</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">{conversionRate}%</p>
                    <p className="text-xs text-muted-foreground">Conversion Rate</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">₹{(avgDealSize / 100000).toFixed(0)}L</p>
                    <p className="text-xs text-muted-foreground">Avg Deal Size</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Monthly Trend (₹ Lakhs)
                  </h4>
                  {monthlyRevenue.slice(-3).map((month, index) => (
                    <div key={month.month} className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                      <span className="font-medium">{month.month} 2024</span>
                      <span className="font-bold text-green-600">₹{(month.revenue / 100000).toFixed(0)}L</span>
                    </div>
                  ))}
                </div>
                <Link href="/revenue-analytics">
                  <Button variant="outline" className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-lg font-semibold" style={{color: 'white', backgroundColor: '#0056D2'}}>
                    <PieChart className="mr-2 h-4 w-4" />
                    Detailed Analytics
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-orange-600" />
                Performance Hub
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformingProperty ? (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">Top Performer</h4>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Excellent
                      </Badge>
                    </div>
                    <p className="text-sm font-medium">{topPerformingProperty.title}</p>
                    <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                      <div className="text-center">
                        <p className="font-bold">1.2K</p>
                        <p className="text-muted-foreground">Views</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold">23</p>
                        <p className="text-muted-foreground">Inquiries</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold">1.9%</p>
                        <p className="text-muted-foreground">Conversion</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Performance data will appear here</p>
                    <p className="text-xs text-muted-foreground">Add properties to see insights</p>
                  </div>
                )}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Total Property Views</span>
                    <span className="font-medium">{totalViews.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Avg Response Time</span>
                    <span className="font-medium">2.4 hours</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Customer Satisfaction</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-medium">4.8/5</span>
                    </div>
                  </div>
                </div>
                <Link href="/performance-hub">
                  <Button variant="outline" className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-lg font-semibold" style={{color: 'white', backgroundColor: '#0056D2'}}>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Performance Insights
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                Recent Inquiries
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentInquiries.length > 0 ? (
                <div className="space-y-3">
                  {recentInquiries.map((inquiry, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">New Inquiry #{inquiry.id}</h4>
                        <Badge variant="outline" className="text-xs">
                          {inquiry.status || 'new'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">Property interest inquiry</p>
                      <div className="flex gap-1">
                        <Button size="sm" className="h-6 text-xs">
                          <Phone className="w-3 h-3 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline" className="h-6 text-xs">
                          <Mail className="w-3 h-3 mr-1" />
                          Email
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No recent inquiries</p>
                  <p className="text-xs text-muted-foreground">New inquiries will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => setShowAddProperty(true)}>
                <Building className="mr-2 h-4 w-4" />
                Add New Property
              </Button>
              <Link href="/marketing-tools">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Marketing Tools
                </Button>
              </Link>
              <Link href="/booking-scheduling">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Visits
                </Button>
              </Link>
              <Link href="/ai-insights">
                <Button variant="outline" className="w-full justify-start">
                  <Zap className="mr-2 h-4 w-4" />
                  AI Insights
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                Alerts & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium">Pending Response</span>
                  </div>
                  <p className="text-xs text-orange-700">3 inquiries need your response</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Market Update</span>
                  </div>
                  <p className="text-xs text-blue-700">Prices in your area increased by 8.5%</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">Goal Achieved</span>
                  </div>
                  <p className="text-xs text-green-700">Monthly lead target reached!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Property Portfolio Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="w-5 h-5 text-blue-600" />
              Property Portfolio Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-800">{mockProperties.filter(p => p.status === "available").length}</p>
                <p className="text-sm text-green-600">Available</p>
                <div className="flex items-center justify-center mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                  <span className="text-xs text-green-600">Active</span>
                </div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-800">{mockProperties.filter(p => p.status === "pending").length}</p>
                <p className="text-sm text-orange-600">Under Review</p>
                <p className="text-xs text-muted-foreground mt-1">Pending approval</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-800">{mockProperties.filter(p => p.status === "sold").length}</p>
                <p className="text-sm text-blue-600">Sold</p>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-800">{totalViews.toLocaleString()}</p>
                <p className="text-sm text-purple-600">Total Views</p>
                <div className="flex items-center justify-center mt-1">
                  <TrendingUp className="w-3 h-3 text-green-600 mr-1" />
                  <span className="text-xs text-green-600">+12%</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link href="/properties" className="flex-1">
                <Button variant="outline" className="w-full">
                  <Building className="mr-2 h-4 w-4" />
                  Manage Properties
                </Button>
              </Link>
              <Button onClick={() => setShowAddProperty(true)} className="flex-1">
                <Plus className="mr-2 h-4 w-4" />
                Add New Property
              </Button>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
