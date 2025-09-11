

import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { Textarea } from "../../../ui/textarea";
import { Calculator, TrendingUp, MapPin, Calendar, DollarSign, FileText, Upload } from "lucide-react";
import { mockProperties } from "../lib/mock-data";
import { useState } from "react";

export default function Valuation() {
  const [selectedProperty, setSelectedProperty] = useState<string>("");
  const [valuationMethod, setValuationMethod] = useState<string>("comparative");

  const mockValuations = [
    {
      id: "val-1",
      propertyId: "prop-1",
      currentValue: 850000,
      previousValue: 800000,
      change: 6.25,
      lastUpdated: new Date("2024-12-01"),
      method: "Comparative Market Analysis",
      confidence: "High",
      factors: ["Recent sales", "Market trends", "Property condition"]
    },
    {
      id: "val-2", 
      propertyId: "prop-2",
      currentValue: 1200000,
      previousValue: 1150000,
      change: 4.35,
      lastUpdated: new Date("2024-11-28"),
      method: "Professional Appraisal",
      confidence: "Very High",
      factors: ["Professional assessment", "Unique features", "Location premium"]
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  const getChangeColor = (change: number) => {
    return change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : "text-gray-600";
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence.toLowerCase()) {
      case "very high":
        return "bg-green-100 text-green-800";
      case "high":
        return "bg-blue-100 text-blue-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Property Valuation & Pricing</h2>
      </div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Property Valuation & Pricing</h1>
            <p className="text-muted-foreground">Get accurate property valuations and pricing insights</p>
          </div>
          <Button>
            <Calculator className="mr-2 h-4 w-4" />
            Request Professional Valuation
          </Button>
        </div>

        {/* Valuation Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
                  <p className="text-2xl font-bold text-foreground">$2.85M</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-xs text-green-600 mt-1">+8.5% this quarter</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Property Value</p>
                  <p className="text-2xl font-bold text-foreground">$950K</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-xs text-blue-600 mt-1">Market average: $875K</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Recent Valuations</p>
                  <p className="text-2xl font-bold text-foreground">{mockValuations.length}</p>
                </div>
                <FileText className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Updated this month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Market Trend</p>
                  <p className="text-2xl font-bold text-green-600">+5.2%</p>
                </div>
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">YoY growth</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Valuation Tool */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Valuation Tool</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="property-select">Select Property</Label>
                <Select value={selectedProperty} onValueChange={setSelectedProperty}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a property" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockProperties.map((property) => (
                      <SelectItem key={property.id} value={property.id}>
                        {property.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="valuation-method">Valuation Method</Label>
                <Select value={valuationMethod} onValueChange={setValuationMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comparative">Comparative Market Analysis</SelectItem>
                    <SelectItem value="cost">Cost Approach</SelectItem>
                    <SelectItem value="income">Income Approach</SelectItem>
                    <SelectItem value="automated">Automated Valuation Model</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="additional-info">Additional Information</Label>
                <Textarea 
                  id="additional-info" 
                  placeholder="Recent renovations, unique features, etc."
                  rows={3}
                />
              </div>
              
              <Button className="w-full">
                <Calculator className="mr-2 h-4 w-4" />
                Generate Valuation
              </Button>
            </CardContent>
          </Card>

          {/* Recent Valuations */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Valuations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockValuations.map((valuation) => {
                    const property = mockProperties.find(p => p.id === valuation.propertyId);
                    if (!property) return null;
                    
                    return (
                      <div key={valuation.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <img 
                              src={property.images?.[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"}
                              alt={property.title}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div>
                              <h4 className="font-semibold text-foreground">{property.title}</h4>
                              <p className="text-sm text-muted-foreground flex items-center">
                                <MapPin className="w-3 h-3 mr-1" />
                                {property.location}
                              </p>
                            </div>
                          </div>
                          <Badge className={getConfidenceColor(valuation.confidence)}>
                            {valuation.confidence} Confidence
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-sm text-muted-foreground">Current Value</p>
                            <p className="text-xl font-bold text-foreground">
                              {formatCurrency(valuation.currentValue)}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Change</p>
                            <p className={`text-xl font-bold ${getChangeColor(valuation.change)}`}>
                              {valuation.change > 0 ? '+' : ''}{valuation.change.toFixed(1)}%
                            </p>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm text-muted-foreground mb-1">Key Factors</p>
                          <div className="flex flex-wrap gap-1">
                            {valuation.factors.map((factor, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {factor}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Method: {valuation.method}</span>
                          <span>Updated: {formatDate(valuation.lastUpdated)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Market Insights */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Market Insights & Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Market Trend</h4>
                  <p className="text-sm text-blue-800">
                    Property values in your area are trending upward with a 5.2% increase over the past year.
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Pricing Strategy</h4>
                  <p className="text-sm text-green-800">
                    Consider pricing 2-3% above market value for your premium properties based on current demand.
                  </p>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">Best Time to Sell</h4>
                  <p className="text-sm text-orange-800">
                    Spring market (March-May) typically sees 15% higher sale prices in your market area.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
