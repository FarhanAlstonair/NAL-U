import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { TrendingUp, MapPin, Shield, Thermometer, Wifi, Car } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function MarketInsights() {
  const navigate = useNavigate();
  const insights = [
    {
      title: "Property Valuation Tool",
      description: "Get instant property valuations powered by AI",
      icon: TrendingUp,
      color: "bg-[#0056D2]",
    },
    {
      title: "Locality Insights",
      description: "Comprehensive area analysis with CFI scoring",
      icon: MapPin,
      color: "bg-[#00BFA6]",
    },
    {
      title: "Climate Risk Assessment",
      description: "Environmental risk factors and safety ratings",
      icon: Thermometer,
      color: "bg-orange-600",
    },
  ];

  const localityFeatures = [
    { icon: Wifi, label: "Connectivity", score: "9.2" },
    { icon: Shield, label: "Safety", score: "8.7" },
    { icon: Car, label: "Transport", score: "8.9" },
    { icon: TrendingUp, label: "Growth", score: "9.1" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Market Insights</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Make informed decisions with our comprehensive market analysis and data-driven insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Interactive Price Heatmap */}
          <div className="relative">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-[#0056D2]" />
                  Price Heatmap - India
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg overflow-hidden h-80">
                  {/* Interactive India Map */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15076784.85628842!2d73.7250245!3d20.750301699999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                  
                  {/* Map Controls Overlay */}
                  <div className="absolute top-4 left-4 bg-white rounded-lg p-2 shadow-lg">
                    <div className="text-xs font-semibold text-gray-700">Interactive Map</div>
                    <div className="text-xs text-gray-500">Zoom & Pan Available</div>
                  </div>
                  
                  {/* Property Stats */}
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-white rounded-lg p-3 shadow-lg">
                      <div className="text-xs font-semibold mb-2">Total Properties</div>
                      <div className="text-lg font-bold text-[#0056D2]">45+</div>
                      <div className="text-xs text-gray-500">Across India</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Insights Cards */}
          <div className="space-y-6">
            {insights.map((insight, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`${insight.color} p-3 rounded-lg`}>
                      <insight.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-900 mb-2">
                        {insight.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{insight.description}</p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          if (insight.title === "Property Valuation Tool") {
                            navigate('/emi-calculator?tab=valuation');
                          }
                        }}
                      >
                        Try Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Locality Features */}
            <Card>
              <CardHeader>
                <CardTitle>Locality Analysis - Bandra West</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {localityFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <feature.icon className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium">{feature.label}</span>
                      </div>
                      <Badge variant="secondary" className="bg-[#00BFA6] text-white">
                        {feature.score}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex space-x-2">
                  <Badge className="bg-green-100 text-green-800">Low Climate Risk</Badge>
                  <Badge className="bg-blue-100 text-blue-800">High Connectivity</Badge>
                  <Badge className="bg-purple-100 text-purple-800">Premium Location</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}