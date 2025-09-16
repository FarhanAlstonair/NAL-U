import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

const UNITS = [
  { key: 'sqft', label: 'Square Feet', toSqft: 1 },
  { key: 'sqm', label: 'Square Meter', toSqft: 10.7639 },
  { key: 'sqyd', label: 'Square Yard', toSqft: 9 },
  { key: 'acre', label: 'Acre', toSqft: 43560 },
  { key: 'hectare', label: 'Hectare', toSqft: 107639 },
];

export default function AreaConverter() {
  const [value, setValue] = useState(1000);
  const [from, setFrom] = useState('sqft');
  const [to, setTo] = useState('sqm');

  const result = useMemo(() => {
    const fromUnit = UNITS.find(u => u.key === from)!;
    const toUnit = UNITS.find(u => u.key === to)!;
    const sqft = value * fromUnit.toSqft;
    const converted = sqft / toUnit.toSqft;
    return converted;
  }, [value, from, to]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Area Converter</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Convert one area into any other easily</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Convert Units</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <Label>Value</Label>
              <Input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))}/>
            </div>
            <div>
              <Label>From</Label>
              <select className="w-full p-2 border rounded" value={from} onChange={(e) => setFrom(e.target.value)}>
                {UNITS.map(u => <option key={u.key} value={u.key}>{u.label}</option>)}
              </select>
            </div>
            <div>
              <Label>To</Label>
              <select className="w-full p-2 border rounded" value={to} onChange={(e) => setTo(e.target.value)}>
                {UNITS.map(u => <option key={u.key} value={u.key}>{u.label}</option>)}
              </select>
            </div>
            <div className="md:col-span-3 text-center text-xl font-semibold text-[#0056D2]">Result: {result.toLocaleString(undefined, { maximumFractionDigits: 3 })}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


