import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Gavel, Scale, ClipboardCheck, BarChart2, ArrowRight, Compare } from "lucide-react";

export function NALServices() {
  const services = [
    {
      title: "Urgent Sale Value",
      description: "Quick valuation service for sellers needing fast deals",
      icon: Scale,
      color: "bg-[#0056D2]",
      features: ["Instant Estimate", "Market Adjusted", "Expert Review"],
      price: "",
      popular: true,
    },
    {
      title: "Booking Management",
      description: "Schedule property inspections and verifications effortlessly",
      icon: ClipboardCheck,
      color: "bg-[#00BFA6]",
      features: ["Slot Booking", "Digital Reports", "Reminders"],
      price: "",
      popular: false,
    },
    {
      title: "Bidding Service",
      description: "Auction-style property deals for faster closures",
      icon: Gavel,
      color: "bg-purple-600",
      features: ["Live Bids", "Transparent Rules", "Seller Controls"],
      price: "",
      popular: false,
    },
    {
      title: "Property Comparison Tool",
      description: "Evaluate and compare properties across listings",
      icon: BarChart2,
      color: "bg-orange-600",
      features: ["Side-by-side", "Scores & Pros/Cons", "Save & Share"],
      price: "",
      popular: false,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Property Tools & Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Complete real estate ecosystem with trusted services for every step of your property journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className={`group hover:shadow-xl transition-all duration-300 relative ${
              service.popular ? 'ring-2 ring-[#00BFA6] ring-offset-2' : ''
            }`}>
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-[#00BFA6] text-white">Popular</Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <p className="text-gray-600">{service.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="mb-4">
                  <div className="text-lg font-bold text-[#0056D2] mb-4">{service.price}</div>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-[#00BFA6] rounded-full"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button className="w-full bg-[#0056D2] hover:bg-[#0056D2]/90 text-white group">
                  Book Service
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        
      </div>
    </section>
  );
}