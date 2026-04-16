import { CalculatorConfig } from '@/types/calculator';

export const mathCalculators: CalculatorConfig[] = [
  {
    slug: 'percentage-calculator',
    title: 'Percentage Calculator',
    description: 'Calculate percentages easily — find percentage of a number, percentage change, and more.',
    category: 'math',
    icon: 'Percent',
    keywords: ['percentage calculator', 'percent calculator', 'percentage of number'],
    fields: [
      { name: 'number', label: 'Number', type: 'number', defaultValue: 500 },
      { name: 'percentage', label: 'Percentage (%)', type: 'number', defaultValue: 20 },
    ],
    calculate: (v) => {
      const result = v.number * v.percentage / 100;
      return [
        { label: `${v.percentage}% of ${v.number}`, value: result.toFixed(2), highlight: true },
        { label: `${v.number} is what % of ${result.toFixed(0)}?`, value: result > 0 ? ((v.number / result) * 100).toFixed(2) + '%' : 'N/A' },
        { label: 'Increase by %', value: (v.number + result).toFixed(2) },
        { label: 'Decrease by %', value: (v.number - result).toFixed(2) },
      ];
    },
    formula: 'Result = Number × Percentage / 100',
    formulaExplanation: 'To find a percentage of a number, multiply the number by the percentage and divide by 100.',
    example: { input: 'Number: 500 | Percentage: 20%', output: '20% of 500 = 100' },
    faqs: [
      { question: 'How do I calculate percentage?', answer: 'To find X% of Y: multiply Y by X and divide by 100. Example: 20% of 500 = 500 × 20 / 100 = 100.' },
      { question: 'How to calculate percentage increase?', answer: 'Percentage increase = ((New Value - Old Value) / Old Value) × 100.' },
    ],
    relatedSlugs: ['discount-calculator', 'gst-calculator', 'ratio-calculator'],
  },
  {
    slug: 'average-calculator',
    title: 'Average Calculator',
    description: 'Calculate the average (mean) of a set of numbers quickly and easily.',
    category: 'math',
    icon: 'BarChart2',
    keywords: ['average calculator', 'mean calculator', 'average of numbers'],
    fields: [
      { name: 'numbers', label: 'Enter numbers (comma separated)', type: 'text', defaultValue: '10,20,30,40,50', placeholder: 'e.g. 10, 20, 30' },
    ],
    calculate: (v) => {
      const nums = String(v.numbers).split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length === 0) return [{ label: 'Please enter valid numbers', value: '', highlight: true }];
      const sum = nums.reduce((a, b) => a + b, 0);
      const avg = sum / nums.length;
      const sorted = [...nums].sort((a, b) => a - b);
      const median = nums.length % 2 === 0 ? (sorted[nums.length / 2 - 1] + sorted[nums.length / 2]) / 2 : sorted[Math.floor(nums.length / 2)];
      return [
        { label: 'Average (Mean)', value: avg.toFixed(2), highlight: true },
        { label: 'Sum', value: sum.toFixed(2) },
        { label: 'Count', value: nums.length },
        { label: 'Median', value: median.toFixed(2) },
        { label: 'Min', value: Math.min(...nums).toFixed(2) },
        { label: 'Max', value: Math.max(...nums).toFixed(2) },
      ];
    },
    formula: 'Average = Sum of all numbers / Count of numbers',
    formulaExplanation: 'Add all the numbers together and divide by how many numbers there are.',
    example: { input: 'Numbers: 10, 20, 30, 40, 50', output: 'Average: 30 | Sum: 150 | Count: 5' },
    faqs: [
      { question: 'What is the difference between mean and median?', answer: 'Mean is the sum divided by count. Median is the middle value when sorted. Median is less affected by outliers.' },
    ],
    relatedSlugs: ['percentage-calculator', 'gpa-calculator'],
  },
  {
    slug: 'ratio-calculator',
    title: 'Ratio Calculator',
    description: 'Simplify ratios and solve ratio proportions. Find the missing value in a proportion.',
    category: 'math',
    icon: 'Divide',
    keywords: ['ratio calculator', 'proportion calculator', 'simplify ratio'],
    fields: [
      { name: 'a', label: 'A', type: 'number', defaultValue: 12 },
      { name: 'b', label: 'B', type: 'number', defaultValue: 18 },
    ],
    calculate: (v) => {
      const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
      const g = gcd(Math.abs(Math.round(v.a)), Math.abs(Math.round(v.b)));
      return [
        { label: 'Simplified Ratio', value: `${Math.round(v.a) / g} : ${Math.round(v.b) / g}`, highlight: true },
        { label: 'As Fraction', value: `${Math.round(v.a)}/${Math.round(v.b)}` },
        { label: 'As Decimal', value: (v.a / v.b).toFixed(4) },
        { label: 'As Percentage', value: ((v.a / v.b) * 100).toFixed(2) + '%' },
      ];
    },
    formula: 'Simplified Ratio = A/GCD : B/GCD',
    formulaExplanation: 'Find the Greatest Common Divisor (GCD) and divide both numbers by it to simplify.',
    example: { input: 'A: 12 | B: 18', output: 'Simplified: 2 : 3' },
    faqs: [
      { question: 'How do I simplify a ratio?', answer: 'Find the GCD of both numbers and divide each by it. For 12:18, GCD is 6, so simplified ratio is 2:3.' },
    ],
    relatedSlugs: ['percentage-calculator', 'fraction-calculator'],
  },
  {
    slug: 'fraction-calculator',
    title: 'Fraction Calculator',
    description: 'Add, subtract, multiply, and divide fractions with step-by-step solutions.',
    category: 'math',
    icon: 'Slash',
    keywords: ['fraction calculator', 'add fractions', 'fraction solver'],
    fields: [
      { name: 'n1', label: 'Numerator 1', type: 'number', defaultValue: 1 },
      { name: 'd1', label: 'Denominator 1', type: 'number', defaultValue: 3 },
      { name: 'op', label: 'Operation', type: 'select', defaultValue: '+', options: [{ label: 'Add (+)', value: '+' }, { label: 'Subtract (-)', value: '-' }, { label: 'Multiply (×)', value: '*' }, { label: 'Divide (÷)', value: '/' }] },
      { name: 'n2', label: 'Numerator 2', type: 'number', defaultValue: 1 },
      { name: 'd2', label: 'Denominator 2', type: 'number', defaultValue: 4 },
    ],
    calculate: (v) => {
      let rn: number, rd: number;
      if (v.op === '+') { rn = v.n1 * v.d2 + v.n2 * v.d1; rd = v.d1 * v.d2; }
      else if (v.op === '-') { rn = v.n1 * v.d2 - v.n2 * v.d1; rd = v.d1 * v.d2; }
      else if (v.op === '*') { rn = v.n1 * v.n2; rd = v.d1 * v.d2; }
      else { rn = v.n1 * v.d2; rd = v.d1 * v.n2; }
      const gcd = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcd(y, x % y);
      const g = gcd(Math.abs(rn), Math.abs(rd));
      return [
        { label: 'Result', value: `${rn / g}/${rd / g}`, highlight: true },
        { label: 'Decimal', value: (rn / rd).toFixed(6) },
        { label: 'Unsimplified', value: `${rn}/${rd}` },
      ];
    },
    formula: 'a/b + c/d = (a×d + c×b) / (b×d)',
    formulaExplanation: 'For addition/subtraction: find common denominator. For multiplication: multiply across. For division: flip and multiply.',
    example: { input: '1/3 + 1/4', output: '7/12 ≈ 0.5833' },
    faqs: [
      { question: 'How do I add fractions?', answer: 'Find a common denominator, adjust numerators, then add. Example: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.' },
    ],
    relatedSlugs: ['percentage-calculator', 'ratio-calculator'],
  },
  {
    slug: 'age-calculator',
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, days, hours, minutes, and seconds from your date of birth.',
    category: 'math',
    icon: 'Calendar',
    keywords: ['age calculator', 'date of birth age calculator', 'exact age calculator'],
    fields: [
      { name: 'dob', label: 'Date of Birth', type: 'date', defaultValue: '' },
    ],
    calculate: (v) => {
      if (!v.dob) return [{ label: 'Please enter date of birth', value: '', highlight: true }];
      const birth = new Date(v.dob);
      const now = new Date();
      const diff = now.getTime() - birth.getTime();
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      let years = now.getFullYear() - birth.getFullYear();
      let months = now.getMonth() - birth.getMonth();
      let days = now.getDate() - birth.getDate();
      if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (months < 0) { years--; months += 12; }
      return [
        { label: 'Age', value: `${years} years, ${months} months, ${days} days`, highlight: true },
        { label: 'Total Days', value: totalDays.toLocaleString('en-IN') },
        { label: 'Total Weeks', value: Math.floor(totalDays / 7).toLocaleString('en-IN') },
        { label: 'Total Hours', value: Math.floor(diff / (1000 * 60 * 60)).toLocaleString('en-IN') },
        { label: 'Next Birthday', value: (() => {
          const next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
          if (next <= now) next.setFullYear(next.getFullYear() + 1);
          const daysUntil = Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
          return `${daysUntil} days away`;
        })() },
      ];
    },
    formula: 'Age = Current Date - Date of Birth',
    formulaExplanation: 'Calculated by finding the difference between current date and birth date in years, months, and days.',
    example: { input: 'DOB: January 15, 1995', output: 'Age: 31 years, 3 months, 1 day (approx.)' },
    faqs: [
      { question: 'How is age calculated exactly?', answer: 'We subtract the birth date from today, accounting for varying month lengths and leap years to give you the exact age in years, months, and days.' },
    ],
    relatedSlugs: ['date-calculator', 'age-difference-calculator', 'time-calculator'],
  },
  {
    slug: 'time-calculator',
    title: 'Time Calculator',
    description: 'Add or subtract hours, minutes, and seconds. Convert between time units.',
    category: 'math',
    icon: 'Clock',
    keywords: ['time calculator', 'hours minutes calculator', 'time duration calculator'],
    fields: [
      { name: 'h1', label: 'Hours', type: 'number', defaultValue: 2, min: 0 },
      { name: 'm1', label: 'Minutes', type: 'number', defaultValue: 30, min: 0 },
      { name: 's1', label: 'Seconds', type: 'number', defaultValue: 0, min: 0 },
      { name: 'op', label: 'Operation', type: 'select', defaultValue: '+', options: [{ label: 'Add (+)', value: '+' }, { label: 'Subtract (-)', value: '-' }] },
      { name: 'h2', label: 'Hours 2', type: 'number', defaultValue: 1, min: 0 },
      { name: 'm2', label: 'Minutes 2', type: 'number', defaultValue: 45, min: 0 },
      { name: 's2', label: 'Seconds 2', type: 'number', defaultValue: 0, min: 0 },
    ],
    calculate: (v) => {
      const t1 = v.h1 * 3600 + v.m1 * 60 + v.s1;
      const t2 = v.h2 * 3600 + v.m2 * 60 + v.s2;
      const total = v.op === '+' ? t1 + t2 : Math.abs(t1 - t2);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      return [
        { label: 'Result', value: `${h}h ${m}m ${s}s`, highlight: true },
        { label: 'Total Minutes', value: (total / 60).toFixed(1) },
        { label: 'Total Seconds', value: total.toLocaleString('en-IN') },
      ];
    },
    formula: 'Convert to seconds → Add/Subtract → Convert back',
    formulaExplanation: 'Convert both times to total seconds, perform the operation, then convert back to hours:minutes:seconds.',
    example: { input: '2h 30m + 1h 45m', output: '4h 15m 0s' },
    faqs: [
      { question: 'How to add hours and minutes?', answer: 'Convert everything to minutes (or seconds), add them up, then convert back. Or use this calculator for instant results.' },
    ],
    relatedSlugs: ['age-calculator', 'date-calculator', 'speed-calculator'],
  },
  {
    slug: 'speed-calculator',
    title: 'Speed Calculator',
    description: 'Calculate speed, distance, or time using the speed-distance-time formula.',
    category: 'math',
    icon: 'Gauge',
    keywords: ['speed calculator', 'distance time calculator', 'speed formula calculator'],
    fields: [
      { name: 'solve', label: 'Solve For', type: 'select', defaultValue: 'speed', options: [{ label: 'Speed', value: 'speed' }, { label: 'Distance', value: 'distance' }, { label: 'Time', value: 'time' }] },
      { name: 'distance', label: 'Distance (km)', type: 'number', defaultValue: 100, min: 0 },
      { name: 'time', label: 'Time (hours)', type: 'number', defaultValue: 2, min: 0.01, step: 0.1 },
      { name: 'speed', label: 'Speed (km/h)', type: 'number', defaultValue: 60, min: 0 },
    ],
    calculate: (v) => {
      if (v.solve === 'speed') {
        const s = v.distance / v.time;
        return [
          { label: 'Speed', value: s.toFixed(2), suffix: ' km/h', highlight: true },
          { label: 'Speed (m/s)', value: (s / 3.6).toFixed(2), suffix: ' m/s' },
        ];
      } else if (v.solve === 'distance') {
        const d = v.speed * v.time;
        return [{ label: 'Distance', value: d.toFixed(2), suffix: ' km', highlight: true }];
      } else {
        const t = v.distance / v.speed;
        const h = Math.floor(t);
        const m = Math.round((t - h) * 60);
        return [
          { label: 'Time', value: `${h}h ${m}m`, highlight: true },
          { label: 'Time (decimal hours)', value: t.toFixed(2), suffix: ' hours' },
        ];
      }
    },
    formula: 'Speed = Distance / Time',
    formulaExplanation: 'Speed equals distance divided by time. Rearrange to find distance (Speed × Time) or time (Distance / Speed).',
    example: { input: 'Distance: 100 km | Time: 2 hours', output: 'Speed: 50 km/h' },
    faqs: [
      { question: 'How to convert km/h to m/s?', answer: 'Divide km/h by 3.6 to get m/s. Example: 72 km/h = 20 m/s.' },
    ],
    relatedSlugs: ['distance-calculator', 'time-calculator', 'fuel-cost-calculator'],
  },
  {
    slug: 'distance-calculator',
    title: 'Distance Calculator',
    description: 'Calculate distance between two points or from speed and time.',
    category: 'math',
    icon: 'Map',
    keywords: ['distance calculator', 'distance formula', 'distance from speed and time'],
    fields: [
      { name: 'speed', label: 'Speed (km/h)', type: 'number', defaultValue: 60, min: 0 },
      { name: 'time', label: 'Time (hours)', type: 'number', defaultValue: 3, min: 0, step: 0.1 },
    ],
    calculate: (v) => {
      const dist = v.speed * v.time;
      return [
        { label: 'Distance', value: dist.toFixed(2), suffix: ' km', highlight: true },
        { label: 'Distance (miles)', value: (dist * 0.621371).toFixed(2), suffix: ' miles' },
        { label: 'Distance (meters)', value: Math.round(dist * 1000).toLocaleString('en-IN'), suffix: ' m' },
      ];
    },
    formula: 'Distance = Speed × Time',
    formulaExplanation: 'Multiply speed by time to get the distance covered.',
    example: { input: 'Speed: 60 km/h | Time: 3 hours', output: 'Distance: 180 km' },
    faqs: [
      { question: 'How to calculate distance?', answer: 'Multiply speed by time. If traveling at 60 km/h for 3 hours, distance = 60 × 3 = 180 km.' },
    ],
    relatedSlugs: ['speed-calculator', 'fuel-cost-calculator', 'time-calculator'],
  },
];
