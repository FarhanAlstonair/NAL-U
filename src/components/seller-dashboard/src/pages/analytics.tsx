import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { 
  Eye, 
  Users, 
  TrendingUp, 
  Clock, 
  Download, 
  BarChart3, 
  DollarSign,
  Home,
  Calendar,
  Target,
  Activity,
  MapPin,
  Building
} from "lucide-react";
import { mockProperties, mockLeads } from "../lib/mock-data";
import { useState } from "react";

export default function Analytics() {
  const [timePeriodFilter, setTimePeriodFilter] = useState<string>("30d");
  const [propertyFilter, setPropertyFilter] = useState<string>("all");

  // Calculate analytics data for seller dashboard
  const totalProperties = mockProperties.length;
  const totalViews = mockProperties.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalInquiries = mockLeads.length;
  const avgPrice = mockProperties.reduce((sum, p) => sum + parseFloat(p.price.replace(/[^0-9]/g, '') || '0'), 0) / totalProperties;

  // Market insights data
  const marketData = {
    averageMarketPrice: 750000,
    priceGrowth: 8.5,
    daysOnMarket: 32,
    marketActivity: "High",
    competitorListings: 45,
    seasonalTrend: "Spring peak season"
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Analytics & Market Insights</h2>
      </div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Select value={timePeriodFilter} onValueChange={setTimePeriodFilter}>
              <SelectTrigger className="w-48" data-testid="filter-time-period">
                <SelectValue placeholder="Last 30 Days" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
                <SelectItem value="3m">Last 3 Months</SelectItem>
                <SelectItem value="1y">Last Year</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={propertyFilter} onValueChange={setPropertyFilter}>
              <SelectTrigger className="w-48" data-testid="filter-properties">
                <SelectValue placeholder="All Properties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Properties</SelectItem>
                {mockProperties.map((property) => (
                  <SelectItem key={property.id} value={property.id}>
                    {property.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button variant="secondary" data-testid="export-report-button">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* Property Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card data-testid="analytics-total-properties">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Active Listings</p>
                  <p className="text-2xl font-bold text-foreground">{totalProperties}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Home className="text-blue-600" />
                </div>
              </div>
              <div className="flex items-center text-xs">
                <span className="text-green-600 font-medium">+2</span>
                <span className="text-muted-foreground ml-2">new this month</span>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="analytics-total-views">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-2xl font-bold text-foreground">{totalViews.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Eye className="text-green-600" />
                </div>
              </div>
              <div className="flex items-center text-xs">
                <span className="text-green-600 font-medium">+12.3%</span>
                <span className="text-muted-foreground ml-2">vs last month</span>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="analytics-total-inquiries">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Inquiries</p>
                  <p className="text-2xl font-bold text-foreground">{totalInquiries}</p>
                </div>
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Users className="text-orange-600" />
                </div>
              </div>
              <div className="flex items-center text-xs">
                <span className="text-green-600 font-medium">+15.7%</span>
                <span className="text-muted-foreground ml-2">vs last month</span>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="analytics-avg-price">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Listing Price</p>
                  <p className="text-2xl font-bold text-foreground">${(avgPrice/1000).toFixed(0)}K</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="text-purple-600" />
                </div>
              </div>
              <div className="flex items-center text-xs">
                <span className="text-green-600 font-medium">+5.2%</span>
                <span className="text-muted-foreground ml-2">vs market avg</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Market Insights */}
          <Card data-testid="market-insights">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Market Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <div>
                    <p className="font-medium text-green-900">Market Price Trend</p>
                    <p className="text-sm text-green-700">${marketData.averageMarketPrice.toLocaleString()} avg.</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-800">+{marketData.priceGrowth}%</p>
                    <p className="text-xs text-green-600">YoY growth</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">Days on Market</p>
                      <p className="text-sm text-blue-700">Area average</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-blue-800">{marketData.daysOnMarket} days</p>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-3">
                    <Activity className="h-4 w-4 text-orange-600" />
                    <div>
                      <p className="font-medium text-orange-900">Market Activity</p>
                      <p className="text-sm text-orange-700">{marketData.seasonalTrend}</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-orange-800">{marketData.marketActivity}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Property Performance Details */}
          <Card data-testid="property-performance">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Top Performing Properties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProperties.slice(0, 3).map((property, index) => {
                  const inquiries = mockLeads.filter(l => l.propertyId === property.id).length;
                  const conversionRate = property.views ? ((inquiries / property.views) * 100).toFixed(1) : '0';
                  
                  return (
                    <div key={property.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
                          #{index + 1}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{property.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {property.views} views • {inquiries} inquiries
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{conversionRate}%</p>
                        <p className="text-xs text-muted-foreground">conversion</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Competitive Analysis & Market Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card data-testid="competitive-analysis">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Competitive Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div>
                    <p className="font-medium text-purple-900">Similar Listings in Area</p>
                    <p className="text-sm text-purple-700">Within 1 mile radius</p>
                  </div>
                  <p className="text-lg font-bold text-purple-800">{marketData.competitorListings}</p>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-red-900">Price Competitiveness</p>
                    <p className="text-sm text-red-700">Compared to similar properties</p>
                  </div>
                  <p className="text-lg font-bold text-red-800">Above Market</p>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg border border-teal-200">
                  <div>
                    <p className="font-medium text-teal-900">Market Share</p>
                    <p className="text-sm text-teal-700">Your listings visibility</p>
                  </div>
                  <p className="text-lg font-bold text-teal-800">12.5%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="market-trends-chart">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Market Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg border-2 border-dashed border-muted">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mb-4 mx-auto" />
                  <p className="text-muted-foreground">Market trends chart would be displayed here</p>
                  <div className="mt-4 text-sm text-muted-foreground space-y-1">
                    <p>• Property prices trending +8.5% YoY</p>
                    <p>• Inventory levels: Moderate (2.3 months)</p>
                    <p>• Best selling price range: $600K-$800K</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
