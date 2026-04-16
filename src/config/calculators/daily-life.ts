import { CalculatorConfig } from '@/types/calculator';

export const dailyLifeCalculators: CalculatorConfig[] = [
  {
    slug: 'age-difference-calculator',
    title: 'Age Difference Calculator',
    description: 'Calculate the exact age difference between two people in years, months and days.',
    category: 'daily-life',
    icon: 'Users',
    keywords: ['age difference calculator', 'age gap calculator'],
    fields: [
      { name: 'date1', label: 'Person 1 Date of Birth', type: 'date', defaultValue: '' },
      { name: 'date2', label: 'Person 2 Date of Birth', type: 'date', defaultValue: '' },
    ],
    calculate: (v) => {
      if (!v.date1 || !v.date2) return [{ label: 'Please enter both dates', value: '', highlight: true }];
      const d1 = new Date(v.date1), d2 = new Date(v.date2);
      const diff = Math.abs(d1.getTime() - d2.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const years = Math.floor(days / 365.25);
      const months = Math.floor((days % 365.25) / 30.44);
      const remDays = Math.floor((days % 365.25) % 30.44);
      return [
        { label: 'Age Difference', value: `${years} years, ${months} months, ${remDays} days`, highlight: true },
        { label: 'Total Days', value: days.toLocaleString('en-IN') },
        { label: 'Total Weeks', value: Math.floor(days / 7).toLocaleString('en-IN') },
      ];
    },
    formula: 'Difference = |Date1 - Date2|',
    formulaExplanation: 'Finds the absolute difference between two dates.',
    example: { input: 'Person 1: Jan 1, 1990 | Person 2: Jun 15, 1995', output: 'Difference: 5 years, 5 months, 14 days' },
    faqs: [
      { question: 'How to calculate age gap?', answer: 'Enter both dates of birth and the calculator will find the exact difference in years, months and days.' },
    ],
    relatedSlugs: ['age-calculator', 'date-calculator'],
  },
  {
    slug: 'date-calculator',
    title: 'Date Calculator',
    description: 'Add or subtract days, months, or years from a date. Find days between two dates.',
    category: 'daily-life',
    icon: 'CalendarDays',
    keywords: ['date calculator', 'days between dates', 'add days to date'],
    fields: [
      { name: 'startDate', label: 'Start Date', type: 'date', defaultValue: '' },
      { name: 'addDays', label: 'Add/Subtract Days', type: 'number', defaultValue: 30 },
    ],
    calculate: (v) => {
      if (!v.startDate) return [{ label: 'Please enter a date', value: '', highlight: true }];
      const start = new Date(v.startDate);
      const result = new Date(start);
      result.setDate(result.getDate() + v.addDays);
      const fmt = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      return [
        { label: 'Result Date', value: fmt(result), highlight: true },
        { label: 'Start Date', value: fmt(start) },
        { label: 'Days Added/Subtracted', value: v.addDays },
      ];
    },
    formula: 'Result = Start Date + Days',
    formulaExplanation: 'Simply adds or subtracts the specified number of days from the start date.',
    example: { input: 'Start: Jan 1, 2026 | Add: 90 days', output: 'Result: April 1, 2026' },
    faqs: [
      { question: 'How to add days to a date?', answer: 'Enter the start date and the number of days to add. Use negative numbers to subtract days.' },
    ],
    relatedSlugs: ['age-calculator', 'age-difference-calculator', 'time-calculator'],
  },
  {
    slug: 'tip-calculator',
    title: 'Tip Calculator',
    description: 'Calculate tip amount and split the bill easily with our free tip calculator.',
    category: 'daily-life',
    icon: 'HandCoins',
    keywords: ['tip calculator', 'bill split calculator', 'restaurant tip calculator'],
    fields: [
      { name: 'bill', label: 'Bill Amount (₹)', type: 'number', defaultValue: 1000, min: 0 },
      { name: 'tip', label: 'Tip Percentage (%)', type: 'number', defaultValue: 10, min: 0, max: 100 },
      { name: 'split', label: 'Split Between', type: 'number', defaultValue: 2, min: 1, max: 50 },
    ],
    calculate: (v) => {
      const tipAmount = v.bill * v.tip / 100;
      const total = v.bill + tipAmount;
      return [
        { label: 'Tip Amount', value: Math.round(tipAmount).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total with Tip', value: Math.round(total).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Per Person', value: Math.round(total / v.split).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Tip Per Person', value: Math.round(tipAmount / v.split).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Tip = Bill × Tip% / 100 | Per Person = Total / People',
    formulaExplanation: 'Calculate tip percentage on bill amount, add to bill, then divide by number of people.',
    example: { input: 'Bill: ₹1,000 | Tip: 10% | Split: 2', output: 'Total: ₹1,100 | Per Person: ₹550' },
    faqs: [
      { question: 'How much should I tip in India?', answer: 'In India, tipping 5-10% at restaurants is common. High-end restaurants may expect 10-15%. Service charge is sometimes already included.' },
    ],
    relatedSlugs: ['discount-calculator', 'gst-calculator'],
  },
  {
    slug: 'electricity-bill-calculator',
    title: 'Electricity Bill Calculator',
    description: 'Estimate your monthly electricity bill based on appliance usage and electricity rate in India.',
    category: 'daily-life',
    icon: 'Zap',
    keywords: ['electricity bill calculator India', 'bijli bill calculator', 'power consumption calculator'],
    fields: [
      { name: 'units', label: 'Monthly Units Consumed (kWh)', type: 'number', defaultValue: 200, min: 0 },
      { name: 'rate', label: 'Rate per Unit (₹)', type: 'number', defaultValue: 6.5, min: 0, step: 0.1 },
      { name: 'fixedCharge', label: 'Fixed/Service Charge (₹)', type: 'number', defaultValue: 100, min: 0 },
    ],
    calculate: (v) => {
      const energyCharge = v.units * v.rate;
      const total = energyCharge + v.fixedCharge;
      return [
        { label: 'Energy Charge', value: Math.round(energyCharge).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Fixed Charge', value: Math.round(v.fixedCharge).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Bill (approx.)', value: Math.round(total).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Daily Cost', value: Math.round(total / 30).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Bill = (Units × Rate) + Fixed Charges',
    formulaExplanation: 'Multiply consumed units by per-unit rate and add fixed/service charges. Actual bills may include taxes and surcharges.',
    example: { input: 'Units: 200 | Rate: ₹6.50 | Fixed: ₹100', output: 'Bill: ₹1,400' },
    faqs: [
      { question: 'What is the average electricity rate in India?', answer: 'Electricity rates vary by state, from ₹3 to ₹10 per unit. Average domestic rate is around ₹5-7 per unit in most states.' },
    ],
    relatedSlugs: ['fuel-cost-calculator', 'unit-converter'],
  },
  {
    slug: 'fuel-cost-calculator',
    title: 'Fuel Cost Calculator',
    description: 'Calculate fuel cost for your trip based on distance, mileage and fuel price in India.',
    category: 'daily-life',
    icon: 'Fuel',
    keywords: ['fuel cost calculator India', 'petrol cost calculator', 'trip fuel calculator'],
    fields: [
      { name: 'distance', label: 'Distance (km)', type: 'number', defaultValue: 500, min: 0 },
      { name: 'mileage', label: 'Mileage (km/litre)', type: 'number', defaultValue: 15, min: 0.1, step: 0.5 },
      { name: 'fuelPrice', label: 'Fuel Price (₹/litre)', type: 'number', defaultValue: 105, min: 0, step: 0.5 },
    ],
    calculate: (v) => {
      const litres = v.distance / v.mileage;
      const cost = litres * v.fuelPrice;
      return [
        { label: 'Fuel Required', value: litres.toFixed(1), suffix: ' litres' },
        { label: 'Total Fuel Cost', value: Math.round(cost).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Cost per km', value: (cost / v.distance).toFixed(2), prefix: '₹' },
      ];
    },
    formula: 'Fuel Cost = (Distance / Mileage) × Fuel Price',
    formulaExplanation: 'Divide distance by mileage to get litres needed, then multiply by fuel price.',
    example: { input: 'Distance: 500 km | Mileage: 15 km/l | Fuel: ₹105/l', output: 'Cost: ₹3,500' },
    faqs: [
      { question: 'What is the current petrol price in India?', answer: 'Petrol prices in India vary by city. As of 2026, prices range from ₹95 to ₹110 per litre. Check your local fuel station for current rates.' },
    ],
    relatedSlugs: ['distance-calculator', 'electricity-bill-calculator'],
  },
  {
    slug: 'unit-converter',
    title: 'Unit Converter',
    description: 'Convert between common units: length, weight, temperature, and volume.',
    category: 'daily-life',
    icon: 'ArrowLeftRight',
    keywords: ['unit converter', 'length converter', 'kg to pounds', 'cm to inches'],
    fields: [
      { name: 'value', label: 'Value', type: 'number', defaultValue: 100 },
      { name: 'category', label: 'Category', type: 'select', defaultValue: 'length', options: [{ label: 'Length', value: 'length' }, { label: 'Weight', value: 'weight' }, { label: 'Temperature', value: 'temperature' }] },
      { name: 'from', label: 'From Unit', type: 'select', defaultValue: 'cm', options: [{ label: 'cm', value: 'cm' }, { label: 'inches', value: 'in' }, { label: 'feet', value: 'ft' }, { label: 'meters', value: 'm' }, { label: 'km', value: 'km' }, { label: 'miles', value: 'mi' }, { label: 'kg', value: 'kg' }, { label: 'pounds', value: 'lb' }, { label: 'grams', value: 'g' }, { label: '°C', value: 'C' }, { label: '°F', value: 'F' }] },
    ],
    calculate: (v) => {
      const toCm: Record<string, number> = { cm: 1, in: 2.54, ft: 30.48, m: 100, km: 100000, mi: 160934 };
      const toKg: Record<string, number> = { kg: 1, lb: 0.453592, g: 0.001 };
      if (['cm', 'in', 'ft', 'm', 'km', 'mi'].includes(v.from)) {
        const inCm = v.value * (toCm[v.from] || 1);
        return [
          { label: 'Centimeters', value: inCm.toFixed(2), suffix: ' cm' },
          { label: 'Inches', value: (inCm / 2.54).toFixed(2), suffix: ' in' },
          { label: 'Feet', value: (inCm / 30.48).toFixed(2), suffix: ' ft' },
          { label: 'Meters', value: (inCm / 100).toFixed(4), suffix: ' m' },
          { label: 'Kilometers', value: (inCm / 100000).toFixed(6), suffix: ' km', highlight: true },
        ];
      } else if (['kg', 'lb', 'g'].includes(v.from)) {
        const inKg = v.value * (toKg[v.from] || 1);
        return [
          { label: 'Kilograms', value: inKg.toFixed(4), suffix: ' kg', highlight: true },
          { label: 'Pounds', value: (inKg / 0.453592).toFixed(4), suffix: ' lb' },
          { label: 'Grams', value: (inKg * 1000).toFixed(2), suffix: ' g' },
        ];
      } else {
        const c = v.from === 'C' ? v.value : (v.value - 32) * 5 / 9;
        const f = v.from === 'F' ? v.value : c * 9 / 5 + 32;
        return [
          { label: 'Celsius', value: c.toFixed(2), suffix: ' °C', highlight: true },
          { label: 'Fahrenheit', value: f.toFixed(2), suffix: ' °F' },
          { label: 'Kelvin', value: (c + 273.15).toFixed(2), suffix: ' K' },
        ];
      }
    },
    formula: 'Varies by conversion type',
    formulaExplanation: 'Uses standard conversion factors between units.',
    example: { input: '100 cm', output: '39.37 inches | 3.28 feet | 1 meter' },
    faqs: [
      { question: 'How many cm in an inch?', answer: '1 inch = 2.54 centimeters. 1 cm = 0.3937 inches.' },
    ],
    relatedSlugs: ['data-storage-converter', 'distance-calculator'],
  },
  {
    slug: 'password-generator',
    title: 'Password Generator',
    description: 'Generate strong, secure random passwords with customizable length and character types.',
    category: 'daily-life',
    icon: 'KeyRound',
    keywords: ['password generator', 'random password generator', 'strong password generator'],
    fields: [
      { name: 'length', label: 'Password Length', type: 'number', defaultValue: 16, min: 4, max: 128 },
      { name: 'type', label: 'Character Types', type: 'select', defaultValue: 'all', options: [{ label: 'All Characters', value: 'all' }, { label: 'Letters + Numbers', value: 'alphanum' }, { label: 'Numbers Only', value: 'numbers' }, { label: 'Letters Only', value: 'letters' }] },
    ],
    calculate: (v) => {
      const chars: Record<string, string> = {
        all: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=',
        alphanum: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
        numbers: '0123456789',
        letters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
      };
      const charset = chars[v.type] || chars.all;
      let password = '';
      for (let i = 0; i < v.length; i++) {
        password += charset[Math.floor(Math.random() * charset.length)];
      }
      const strength = v.length >= 16 && v.type === 'all' ? 'Very Strong' : v.length >= 12 ? 'Strong' : v.length >= 8 ? 'Moderate' : 'Weak';
      return [
        { label: 'Generated Password', value: password, highlight: true },
        { label: 'Strength', value: strength },
        { label: 'Length', value: v.length },
        { label: 'Character Set Size', value: charset.length },
      ];
    },
    formula: 'Random selection from character set',
    formulaExplanation: 'Each character is randomly selected from the chosen character set. Longer passwords with diverse characters are stronger.',
    example: { input: 'Length: 16 | All Characters', output: 'e.g. xK#9mP$2wQ&7nL!4' },
    faqs: [
      { question: 'What makes a strong password?', answer: 'A strong password is at least 12 characters long, uses uppercase, lowercase, numbers, and special characters, and is not a dictionary word.' },
    ],
    relatedSlugs: [],
  },
];
