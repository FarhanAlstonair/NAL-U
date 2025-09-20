import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { TrendingUp, TrendingDown, Activity, MapPin, Eye, Target, AlertTriangle, Zap } from "lucide-react";

export default function MarketIntelligence() {
  const marketData = {
    avgPrice: 485000,
    priceChange: 8.5,
    daysOnMarket: 32,
    inventoryLevel: "Low",
    demandScore: 87,
    competitorCount: 156
  };

  const competitorAnalysis = [
    {
      name: "Premium Properties LLC",
      listings: 24,
      avgPrice: 520000,
      marketShare: 18,
      trend: "up",
      strength: "Luxury segment"
    },
    {
      name: "City Realty Group",
      listings: 31,
      avgPrice: 445000,
      marketShare: 22,
      trend: "down",
      strength: "Volume sales"
    },
    {
      name: "Elite Homes",
      listings: 18,
      avgPrice: 680000,
      marketShare: 15,
      trend: "up",
      strength: "High-end market"
    }
  ];

  const marketTrends = [
    {
      area: "Downtown District",
      avgPrice: 650000,
      change: 12.3,
      inventory: 45,
      hotness: "Very Hot",
      color: "text-red-600"
    },
    {
      area: "Suburban Hills",
      avgPrice: 420000,
      change: 5.8,
      inventory: 78,
      hotness: "Hot",
      color: "text-orange-600"
    },
    {
      area: "Waterfront Area",
      avgPrice: 890000,
      change: -2.1,
      inventory: 23,
      hotness: "Cooling",
      color: "text-blue-600"
    },
    {
      area: "City Center",
      avgPrice: 380000,
      change: 15.7,
      inventory: 92,
      hotness: "Emerging",
      color: "text-green-600"
    }
  ];

  const priceRecommendations = [
    {
      property: "Modern Downtown Apartment",
      currentPrice: 485000,
      suggestedPrice: 520000,
      confidence: 92,
      reason: "Market demand high, similar properties selling 7% above asking"
    },
    {
      property: "Suburban Family Home",
      currentPrice: 380000,
      suggestedPrice: 365000,
      confidence: 78,
      reason: "Inventory high in area, consider competitive pricing"
    },
    {
      property: "Luxury Penthouse",
      currentPrice: 850000,
      suggestedPrice: 825000,
      confidence: 85,
      reason: "Luxury market softening, price adjustment recommended"
    }
  ];

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Market Intelligence</h1>
          <p className="text-muted-foreground">Real-time market insights and competitive analysis</p>
        </div>
        <Button>
          <Activity className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700 font-medium">Avg Market Price</p>
                <p className="text-3xl font-bold text-blue-800">${(marketData.avgPrice / 1000).toFixed(0)}K</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600 font-medium">+{marketData.priceChange}%</span>
                </div>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700 font-medium">Days on Market</p>
                <p className="text-3xl font-bold text-green-800">{marketData.daysOnMarket}</p>
                <p className="text-sm text-green-600 mt-2">Below average</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700 font-medium">Demand Score</p>
                <p className="text-3xl font-bold text-purple-800">{marketData.demandScore}</p>
                <p className="text-sm text-purple-600 mt-2">Very High</p>
              </div>
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700 font-medium">Inventory Level</p>
                <p className="text-3xl font-bold text-orange-800">{marketData.inventoryLevel}</p>
                <p className="text-sm text-orange-600 mt-2">Seller's market</p>
              </div>
              <Eye className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Area Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Market Trends by Area</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketTrends.map((area, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-semibold">{area.area}</h4>
                    <p className="text-sm text-muted-foreground">{area.inventory} active listings</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg">${(area.avgPrice / 1000).toFixed(0)}K</p>
                  <div className="flex items-center justify-center">
                    {area.change > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${area.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {area.change > 0 ? '+' : ''}{area.change}%
                    </span>
                  </div>
                </div>
                <Badge className={area.color}>
                  {area.hotness}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Competitor Analysis & Price Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Competitor Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competitorAnalysis.map((competitor, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{competitor.name}</h4>
                    <div className="flex items-center">
                      {competitor.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                      )}
                      <span className="text-sm font-medium">{competitor.marketShare}%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Listings</p>
                      <p className="font-medium">{competitor.listings}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Avg Price</p>
                      <p className="font-medium">${(competitor.avgPrice / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Strength</p>
                      <p className="font-medium">{competitor.strength}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Price Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {priceRecommendations.map((rec, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm">{rec.property}</h4>
                    <Badge variant="outline" className="text-xs">
                      {rec.confidence}% confidence
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Current</p>
                      <p className="font-bold">${(rec.currentPrice / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Suggested</p>
                      <p className={`font-bold ${rec.suggestedPrice > rec.currentPrice ? 'text-green-600' : 'text-red-600'}`}>
                        ${(rec.suggestedPrice / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </div>
                  <div className="bg-muted/30 p-2 rounded text-xs">
                    <AlertTriangle className="w-3 h-3 inline mr-1" />
                    {rec.reason}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}