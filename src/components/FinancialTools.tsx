import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Calculator, CheckCircle, CreditCard, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EMICalculatorModal } from "./EMICalculatorModal";

export function FinancialTools() {
  const [isEMIModalOpen, setIsEMIModalOpen] = useState(false);
  const navigate = useNavigate();
  const tools = [
    {
      title: "EMI Calculator",
      description: "Calculate your monthly EMI with our advanced calculator",
      icon: Calculator,
      color: "bg-[#0056D2]",
      features: ["Interest Rate Comparison", "Tax Benefits", "Prepayment Options"],
      cta: "Calculate EMI",
    },
    {
      title: "Loan Eligibility Check",
      description: "Check your loan eligibility instantly",
      icon: CheckCircle,
      color: "bg-[#00BFA6]",
      features: ["Instant Approval", "Best Rates", "Multiple Banks"],
      cta: "Apply Now",
      highlight: true,
    },
    {
      title: "Pay Rent with Credit Card",
      description: "Pay your rent with credit card and earn rewards",
      icon: CreditCard,
      color: "bg-purple-600",
      features: ["Earn Rewards", "Easy Payment", "Instant Transfer"],
      cta: "Pay Rent",
    },
  ];

  return (
    <section className="py-16 bg-[#F5F5F5]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Financial Tools</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simplify your property financing with our comprehensive financial tools and services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden group hover:shadow-xl transition-all duration-300 ${
                tool.highlight ? 'ring-2 ring-[#00BFA6] ring-offset-2' : ''
              }`}
            >
              {tool.highlight && (
                <div className="absolute top-0 right-0 bg-[#00BFA6] text-white text-xs px-3 py-1 rounded-bl-lg">
                  Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className={`${tool.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <tool.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">{tool.title}</CardTitle>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6">{tool.description}</p>
                
                <div className="space-y-3 mb-6">
                  {tool.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-[#00BFA6]" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={() => {
                    if (tool.title === "EMI Calculator") {
                      navigate('/emi-calculator');
                    } else if (tool.title === "Loan Eligibility Check") {
                      navigate('/emi-calculator?tab=loan-eligibility');
                    }
                  }}
                  className={`w-full group ${
                    tool.highlight 
                      ? 'bg-[#00BFA6] hover:bg-[#00BFA6]/90' 
                      : 'bg-[#0056D2] hover:bg-[#0056D2]/90'
                  } text-white`}
                >
                  {tool.cta}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>


      </div>
      
      <EMICalculatorModal 
        isOpen={isEMIModalOpen} 
        onClose={() => setIsEMIModalOpen(false)} 
      />
    </section>
  );
}