import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { Calculator, Wallet, TrendingUp } from "lucide-react";

export default function BudgetCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState(100000);
  const [existingEmi, setExistingEmi] = useState(0);
  const [downPayment, setDownPayment] = useState(1000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const maxEmi = Math.max(0, (monthlyIncome - existingEmi) * 0.4);
  const r = interestRate / 12 / 100;
  const n = tenureYears * 12;
  const maxLoan = r > 0 ? (maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n)) : 0;
  const ltv = 0.8; // assume banks fund 80%
  const affordablePropertyValue = (maxLoan + downPayment) / ltv;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Check your affordability range for buying a home</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><Wallet className="w-5 h-5 mr-2"/>Your Financials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="income">Monthly Income</Label>
                <div className="mt-2">
                  <Input id="income" type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(Number(e.target.value))} className="mb-2"/>
                  <Slider value={[monthlyIncome]} onValueChange={(v) => setMonthlyIncome(v[0])} min={20000} max={500000} step={5000}/>
                </div>
              </div>
              <div>
                <Label htmlFor="existing">Existing EMIs (Monthly)</Label>
                <Input id="existing" type="number" value={existingEmi} onChange={(e) => setExistingEmi(Number(e.target.value))}/>
              </div>
              <div>
                <Label htmlFor="down">Down Payment</Label>
                <Input id="down" type="number" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))}/>
              </div>
              <div>
                <Label htmlFor="rate">Interest Rate (% p.a.)</Label>
                <div className="mt-2">
                  <Input id="rate" type="number" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="mb-2"/>
                  <Slider value={[interestRate]} onValueChange={(v) => setInterestRate(v[0])} min={6} max={15} step={0.1}/>
                </div>
              </div>
              <div>
                <Label htmlFor="tenure">Tenure (Years)</Label>
                <div className="mt-2">
                  <Input id="tenure" type="number" value={tenureYears} onChange={(e) => setTenureYears(Number(e.target.value))} className="mb-2"/>
                  <Slider value={[tenureYears]} onValueChange={(v) => setTenureYears(v[0])} min={5} max={30} step={1}/>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><Calculator className="w-5 h-5 mr-2"/>Recommended Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500">Max EMI</div>
                    <div className="text-2xl font-bold text-[#0056D2]">₹{Math.round(maxEmi).toLocaleString()}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500">Max Loan</div>
                    <div className="text-2xl font-bold text-[#00BFA6]">₹{Math.round(maxLoan).toLocaleString()}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-xs text-gray-500">Approx. Property Budget</div>
                    <div className="text-2xl font-bold text-purple-600">₹{Math.round(affordablePropertyValue).toLocaleString()}</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">
                  Assumptions: 40% of net income towards EMIs and 80% LTV.
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><TrendingUp className="w-5 h-5 mr-2"/>Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Increase down payment to boost your affordable budget.</li>
                  <li>Lower interest rate or longer tenure reduces EMI pressure.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}


