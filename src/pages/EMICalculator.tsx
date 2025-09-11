import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { Calculator, TrendingUp, PieChart, BarChart3, CheckCircle, MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export function EMICalculator() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('emi-calculator');
  
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'loan-eligibility') {
      setActiveTab('loan-eligibility');
    } else if (tab === 'valuation') {
      setActiveTab('valuation');
    }
  }, [searchParams]);
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(20);
  const [income, setIncome] = useState(100000);
  const [expenses, setExpenses] = useState(30000);
  const [existingEMI, setExistingEMI] = useState(0);
  const [propertyType, setPropertyType] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [bedrooms, setBedrooms] = useState("");

  const calculateEMI = () => {
    const principal = loanAmount;
    const rate = interestRate / 12 / 100;
    const tenure = loanTenure * 12;
    
    const emi = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
    return Math.round(emi);
  };

  const calculateEligibility = () => {
    const netIncome = income - expenses - existingEMI;
    const maxEMI = netIncome * 0.5; // 50% of net income
    const rate = interestRate / 12 / 100;
    const tenure = loanTenure * 12;
    
    const eligibleAmount = (maxEMI * (Math.pow(1 + rate, tenure) - 1)) / (rate * Math.pow(1 + rate, tenure));
    return Math.round(eligibleAmount);
  };

  const emi = calculateEMI();
  const totalAmount = emi * loanTenure * 12;
  const totalInterest = totalAmount - loanAmount;
  const eligibleAmount = calculateEligibility();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Financial Tools</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simplify your property financing with our comprehensive financial tools and services
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-200 rounded-full p-1">
            <button
              onClick={() => setActiveTab('emi-calculator')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'emi-calculator'
                  ? 'bg-[#0056D2] text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              EMI Calculator
            </button>
            <button
              onClick={() => setActiveTab('loan-eligibility')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'loan-eligibility'
                  ? 'bg-[#0056D2] text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Loan Eligibility Check
            </button>
            <button
              onClick={() => setActiveTab('valuation')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'valuation'
                  ? 'bg-[#0056D2] text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Valuation
            </button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'emi-calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Loan Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Loan Amount */}
              <div>
                <Label htmlFor="loanAmount">Loan Amount</Label>
                <div className="mt-2">
                  <Input
                    id="loanAmount"
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="mb-2"
                  />
                  <Slider
                    value={[loanAmount]}
                    onValueChange={(value) => setLoanAmount(value[0])}
                    max={50000000}
                    min={100000}
                    step={100000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹1L</span>
                    <span>₹5Cr</span>
                  </div>
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <Label htmlFor="interestRate">Interest Rate (% per annum)</Label>
                <div className="mt-2">
                  <Input
                    id="interestRate"
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="mb-2"
                  />
                  <Slider
                    value={[interestRate]}
                    onValueChange={(value) => setInterestRate(value[0])}
                    max={15}
                    min={6}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>6%</span>
                    <span>15%</span>
                  </div>
                </div>
              </div>

              {/* Loan Tenure */}
              <div>
                <Label htmlFor="loanTenure">Loan Tenure (Years)</Label>
                <div className="mt-2">
                  <Input
                    id="loanTenure"
                    type="number"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="mb-2"
                  />
                  <Slider
                    value={[loanTenure]}
                    onValueChange={(value) => setLoanTenure(value[0])}
                    max={30}
                    min={5}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>5 Years</span>
                    <span>30 Years</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {/* EMI Result */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  EMI Calculation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#0056D2] mb-2">
                    ₹{emi.toLocaleString()}
                  </div>
                  <div className="text-gray-600">Monthly EMI</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-xl font-bold text-gray-900">
                      ₹{totalAmount.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Amount</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-xl font-bold text-gray-900">
                      ₹{totalInterest.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Interest</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Breakdown Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Payment Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center">
                  <div className="relative w-48 h-48 mb-6">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#0056D2"
                        strokeWidth="20"
                        strokeDasharray={`${(loanAmount / totalAmount) * 251.2} 251.2`}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#00BFA6"
                        strokeWidth="20"
                        strokeDasharray={`${(totalInterest / totalAmount) * 251.2} 251.2`}
                        strokeDashoffset={`-${(loanAmount / totalAmount) * 251.2}`}
                      />
                    </svg>
                  </div>
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-[#0056D2] rounded mr-3"></div>
                        <span className="text-sm font-medium">Principal Amount</span>
                      </div>
                      <span className="font-bold">₹{loanAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-[#00BFA6] rounded mr-3"></div>
                        <span className="text-sm font-medium">Interest Amount</span>
                      </div>
                      <span className="font-bold">₹{totalInterest.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        )}

        {/* Loan Eligibility Check Tab */}
        {activeTab === 'loan-eligibility' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eligibility Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Income & Expense Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Monthly Income */}
                <div>
                  <Label htmlFor="income">Monthly Income</Label>
                  <Input
                    id="income"
                    type="number"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="mt-2"
                  />
                </div>

                {/* Monthly Expenses */}
                <div>
                  <Label htmlFor="expenses">Monthly Expenses</Label>
                  <Input
                    id="expenses"
                    type="number"
                    value={expenses}
                    onChange={(e) => setExpenses(Number(e.target.value))}
                    className="mt-2"
                  />
                </div>

                {/* Existing EMI */}
                <div>
                  <Label htmlFor="existingEMI">Existing EMI</Label>
                  <Input
                    id="existingEMI"
                    type="number"
                    value={existingEMI}
                    onChange={(e) => setExistingEMI(Number(e.target.value))}
                    className="mt-2"
                  />
                </div>

                {/* Interest Rate */}
                <div>
                  <Label htmlFor="eligibilityRate">Expected Interest Rate (%)</Label>
                  <Input
                    id="eligibilityRate"
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="mt-2"
                  />
                </div>

                {/* Loan Tenure */}
                <div>
                  <Label htmlFor="eligibilityTenure">Loan Tenure (Years)</Label>
                  <Input
                    id="eligibilityTenure"
                    type="number"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Eligibility Results */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Loan Eligibility
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#00BFA6] mb-2">
                      ₹{eligibleAmount.toLocaleString()}
                    </div>
                    <div className="text-gray-600">Maximum Eligible Amount</div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 mt-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-xl font-bold text-gray-900">
                        ₹{Math.round((income - expenses - existingEMI) * 0.5).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">Max EMI (50% of net income)</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-xl font-bold text-gray-900">
                        ₹{(income - expenses - existingEMI).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">Available Income</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Eligibility Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium">Income Stability</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium">Debt-to-Income Ratio</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium">Loan Eligibility</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Valuation Tab */}
        {activeTab === 'valuation' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Property Valuation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type</Label>
                  <select 
                    id="propertyType"
                    value={propertyType} 
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select property type</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="plot">Plot</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="Enter property location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="area">Area (sq ft)</Label>
                  <Input
                    id="area"
                    type="number"
                    placeholder="Enter area in sq ft"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <select 
                    id="bedrooms"
                    value={bedrooms} 
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select bedrooms</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4+ BHK</option>
                  </select>
                </div>
                
                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-600/90"
                  onClick={() => {
                    console.log("Property valuation request:", { propertyType, location, area, bedrooms });
                    alert("Valuation request submitted! Our team will contact you within 24 hours.");
                  }}
                >
                  Get Property Valuation
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Valuation Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Market Analysis</h4>
                    <p className="text-sm text-gray-600">Get comprehensive market analysis for your property</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Price Estimation</h4>
                    <p className="text-sm text-gray-600">Accurate property price estimation based on current market trends</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Comparative Analysis</h4>
                    <p className="text-sm text-gray-600">Compare your property with similar properties in the area</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}