import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { Textarea } from "../../../ui/textarea";
import { Calculator, TrendingUp, MapPin, Calendar, IndianRupee, FileText, Upload } from "lucide-react";
import { useState, useEffect } from "react";

export default function Valuation() {
  const [selectedProperty, setSelectedProperty] = useState<string>("");
  const [valuationMethod, setValuationMethod] = useState<string>("comparative");
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real properties from API
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/listings/');
        if (response.ok) {
          const data = await response.json();
          const propertiesList = data.results || data || [];
          setProperties(propertiesList);
        }
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProperties();
  }, []);

  // Calculate real data based on user's properties
  const totalPortfolioValue = properties.reduce((sum, p) => sum + (p.price || 0), 0);
  const avgPropertyValue = properties.length > 0 ? totalPortfolioValue / properties.length : 0;
  const totalProperties = properties.length;

  // Generate valuations based on real properties
  const generateValuations = () => {
    return properties.slice(0, 3).map((property, index) => ({
      id: `val-${property.id}`,
      propertyId: property.id,
      currentValue: property.price || 0,
      previousValue: (property.price || 0) * 0.95, // 5% lower than current
      change: 5.2 + (index * 1.5), // Varying growth rates
      lastUpdated: new Date(property.created_at || Date.now()),
      method: index === 0 ? "Comparative Market Analysis" : index === 1 ? "Professional Appraisal" : "Automated Valuation Model",
      confidence: index === 0 ? "High" : index === 1 ? "Very High" : "Medium",
      factors: [
        ["Recent sales", "Market trends", "Property condition"],
        ["Professional assessment", "Unique features", "Location premium"],
        ["Automated analysis", "Market data", "Area comparison"]
      ][index]
    }));
  };

  const valuations = generateValuations();

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString()}`;
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(dateObj);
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

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="flex items-center justify-center h-56">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading property data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Property Valuation & Pricing</h2>
          <p className="text-sm text-slate-500 mt-1">Accurate valuations and market-driven pricing insights for your properties.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden sm:inline-flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Import Data
          </Button>

          <Button className="inline-flex items-center gap-2 bg-[#0056D2] hover:bg-[#0046b2]">
            <Calculator className="mr-1 h-4 w-4" />
            Request Professional Valuation
          </Button>
        </div>
      </div>

      {/* KPI summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Portfolio Value</p>
              <p className="mt-1 text-xl font-semibold">{totalPortfolioValue > 0 ? formatCurrency(totalPortfolioValue) : "₹0"}</p>
              <p className="text-xs text-slate-400 mt-1">{totalProperties > 0 ? `${totalProperties} properties` : "No properties"}</p>
            </div>
            <IndianRupee className="w-6 h-6 text-green-600" />
          </div>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Avg. Property Value</p>
              <p className="mt-1 text-xl font-semibold">{avgPropertyValue > 0 ? formatCurrency(avgPropertyValue) : "₹0"}</p>
              <p className="text-xs text-slate-400 mt-1">Market average shown for benchmark</p>
            </div>
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Recent Valuations</p>
              <p className="mt-1 text-xl font-semibold">{valuations.length}</p>
              <p className="text-xs text-slate-400 mt-1">Updated this month</p>
            </div>
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
        </CardContent></Card>

        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Market Trend</p>
              <p className="mt-1 text-xl font-semibold text-green-600">+5.2%</p>
              <p className="text-xs text-slate-400 mt-1">YoY growth</p>
            </div>
            <Calendar className="w-6 h-6 text-orange-600" />
          </div>
        </CardContent></Card>
      </div>

      {/* Main grid: Recent Valuations (wide) + Quick Valuation (sticky right on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent valuations - wide */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Valuations</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {valuations.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No valuations yet</h3>
                  <p className="text-sm text-slate-500">Add properties to get automated valuations and curated market insights.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {valuations.map((valuation) => {
                    const prop = properties.find(p => p.id === valuation.propertyId);
                    if (!prop) return null;

                    return (
                      <div key={valuation.id} className="border border-slate-100 rounded-lg overflow-hidden">
                        {/* Row: main info */}
                        <div className="flex items-center gap-4 p-4">
                          {/* Left: thumbnail + title+address */}
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 bg-slate-100 rounded-md flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5 text-slate-400" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 truncate">{prop.title}</div>
                              <div className="text-xs text-slate-500 flex items-center gap-2 mt-1 truncate">
                                <MapPin className="w-3 h-3" />
                                <span className="truncate">{prop.locality ? `${prop.locality}, ` : ""}{prop.city}</span>
                              </div>
                            </div>
                          </div>

                          {/* Middle: value + change (centered) */}
                          <div className="flex-1 flex flex-col items-center">
                            <div className="text-sm text-slate-500">Value</div>
                            <div className="text-lg font-semibold mt-1">{formatCurrency(valuation.currentValue)}</div>
                            <div className={`text-sm mt-1 ${getChangeColor(valuation.change)}`}>{valuation.change > 0 ? '+' : ''}{valuation.change.toFixed(1)}%</div>
                          </div>

                          {/* Right: method + updated + confidence */}
                          <div className="w-44 flex flex-col items-end">
                            <Badge className={`${getConfidenceColor(valuation.confidence)} px-2 py-1 text-xs mb-2`}>{valuation.confidence} Confidence</Badge>
                            <div className="text-sm font-medium">{valuation.method}</div>
                            <div className="text-xs text-slate-500 mt-1">Updated {formatDate(valuation.lastUpdated)}</div>
                          </div>
                        </div>

                        {/* Key factors row (full width) */}
                        <div className="px-4 pb-4">
                          <div className="text-xs text-slate-500 mb-2">Key Factors</div>
                          <div className="flex flex-wrap gap-2">
                            {valuation.factors.map((f, idx) => (
                              <Badge key={idx} className="text-xs bg-white border border-slate-100 px-2 py-1">{f}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Valuation - sticky right on desktop, stacked above on mobile */}
        <aside className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-24">
            <Card>
              <CardHeader>
                <CardTitle>Quick Valuation</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="property-select" className="text-xs text-slate-600">Choose a property</Label>
                  <Select value={selectedProperty} onValueChange={setSelectedProperty}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder={properties.length > 0 ? "Choose a property" : "No properties available"} />
                    </SelectTrigger>
                    <SelectContent>
                      {properties.map((prop) => (
                        <SelectItem key={prop.id} value={String(prop.id)}>{prop.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="valuation-method" className="text-xs text-slate-600">Comparative Market Analysis</Label>
                  <Select value={valuationMethod} onValueChange={setValuationMethod}>
                    <SelectTrigger className="mt-2">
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
                  <Label htmlFor="additional-info" className="text-xs text-slate-600">Renovations, unique features...</Label>
                  <Textarea id="additional-info" placeholder="Renovations, unique features..." rows={3} className="mt-2" />
                </div>

                <Button className="w-full" disabled={properties.length === 0}>
                  <Calculator className="mr-2 h-4 w-4" />
                  Generate Valuation
                </Button>
              </CardContent>
            </Card>

            {/* compact insights under the quick valuation card */}
            <div className="mt-4 space-y-3">
              <Card>
                <CardContent>
                  <div className="text-xs text-slate-600 font-medium mb-2">Market Snapshot</div>
                  <div className="text-sm text-slate-700">Avg. price: {avgPropertyValue > 0 ? formatCurrency(avgPropertyValue) : "₹0"}</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="text-xs text-slate-600 font-medium mb-2">Tip</div>
                  <div className="text-sm text-slate-700">Consider pricing 2–3% above market for premium listings.</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </aside>
      </div>

      {/* Market Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Market Insights & Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h4 className="font-semibold text-blue-900 mb-1">Your Portfolio</h4>
              <p className="text-sm text-blue-800">{totalProperties > 0 ? `You have ${totalProperties} active properties with an average value of ${formatCurrency(avgPropertyValue)}.` : "No properties in your portfolio yet. Add properties to see insights."}</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <h4 className="font-semibold text-green-900 mb-1">Valuation Status</h4>
              <p className="text-sm text-green-800">{valuations.length > 0 ? `${valuations.length} properties have recent valuations. Keep them updated for accurate pricing.` : "No recent valuations available. Generate valuations for better pricing insights."}</p>
            </div>

            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
              <h4 className="font-semibold text-orange-900 mb-1">Next Steps</h4>
              <p className="text-sm text-orange-800">{properties.length === 0 ? "Start by adding your first property to get personalized market insights." : "Request professional valuations for accurate market positioning."}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 