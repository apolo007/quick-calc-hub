import { CalculatorConfig } from '@/types/calculator';

export const healthCalculators: CalculatorConfig[] = [
  {
    slug: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index (BMI) to check if you are underweight, normal, overweight or obese.',
    category: 'health',
    icon: 'Scale',
    keywords: ['BMI calculator India', 'body mass index calculator', 'BMI check online'],
    fields: [
      { name: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70, min: 1, max: 300 },
      { name: 'height', label: 'Height (cm)', type: 'number', defaultValue: 170, min: 50, max: 300 },
    ],
    calculate: (v) => {
      const h = v.height / 100;
      const bmi = v.weight / (h * h);
      let category = 'Normal';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';
      return [
        { label: 'Your BMI', value: bmi.toFixed(1), highlight: true },
        { label: 'Category', value: category },
        { label: 'Healthy BMI Range', value: '18.5 - 24.9' },
      ];
    },
    formula: 'BMI = Weight (kg) / Height² (m²)',
    formulaExplanation: 'Divide weight in kilograms by the square of height in meters.',
    example: { input: 'Weight: 70 kg | Height: 170 cm', output: 'BMI: 24.2 (Normal)' },
    faqs: [
      { question: 'What is a healthy BMI?', answer: 'A healthy BMI ranges from 18.5 to 24.9. Below 18.5 is underweight, 25-29.9 is overweight, and 30+ is obese. For Asian Indians, overweight may start at BMI 23.' },
      { question: 'Is BMI accurate for everyone?', answer: 'BMI does not account for muscle mass, bone density, or body composition. Athletes may have high BMI but low body fat. Use it as a general indicator, not a definitive measure.' },
    ],
    relatedSlugs: ['bmr-calculator', 'body-fat-calculator', 'ideal-weight-calculator', 'calorie-calculator'],
  },
  {
    slug: 'bmr-calculator',
    title: 'BMR Calculator',
    description: 'Calculate your Basal Metabolic Rate (BMR) to know how many calories your body burns at rest.',
    category: 'health',
    icon: 'Flame',
    keywords: ['BMR calculator', 'basal metabolic rate', 'calories at rest calculator'],
    fields: [
      { name: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70, min: 1 },
      { name: 'height', label: 'Height (cm)', type: 'number', defaultValue: 170, min: 50 },
      { name: 'age', label: 'Age (years)', type: 'number', defaultValue: 30, min: 1, max: 120 },
      { name: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] },
    ],
    calculate: (v) => {
      let bmr: number;
      if (v.gender === 'male') bmr = 88.362 + 13.397 * v.weight + 4.799 * v.height - 5.677 * v.age;
      else bmr = 447.593 + 9.247 * v.weight + 3.098 * v.height - 4.330 * v.age;
      return [
        { label: 'Your BMR', value: Math.round(bmr).toLocaleString('en-IN'), suffix: ' calories/day', highlight: true },
        { label: 'Sedentary (little exercise)', value: Math.round(bmr * 1.2).toLocaleString('en-IN'), suffix: ' cal/day' },
        { label: 'Moderate (3-5 days/week)', value: Math.round(bmr * 1.55).toLocaleString('en-IN'), suffix: ' cal/day' },
        { label: 'Very Active (6-7 days/week)', value: Math.round(bmr * 1.725).toLocaleString('en-IN'), suffix: ' cal/day' },
      ];
    },
    formula: 'BMR (Male) = 88.362 + 13.397×W + 4.799×H - 5.677×A',
    formulaExplanation: 'Uses the Mifflin-St Jeor equation. W = weight in kg, H = height in cm, A = age in years.',
    example: { input: 'Male, 70 kg, 170 cm, 30 years', output: 'BMR: 1,667 calories/day' },
    faqs: [
      { question: 'What is BMR?', answer: 'BMR is the number of calories your body needs to maintain basic life functions like breathing, circulation, and cell production while at complete rest.' },
      { question: 'How do I use BMR for weight loss?', answer: 'To lose weight, consume fewer calories than your TDEE (BMR × activity factor). A deficit of 500 calories/day leads to approximately 0.5 kg weight loss per week.' },
    ],
    relatedSlugs: ['bmi-calculator', 'calorie-calculator', 'ideal-weight-calculator'],
  },
  {
    slug: 'body-fat-calculator',
    title: 'Body Fat Calculator',
    description: 'Estimate your body fat percentage using the US Navy method with simple body measurements.',
    category: 'health',
    icon: 'Activity',
    keywords: ['body fat calculator', 'body fat percentage', 'navy body fat calculator'],
    fields: [
      { name: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] },
      { name: 'waist', label: 'Waist (cm)', type: 'number', defaultValue: 85, min: 30 },
      { name: 'neck', label: 'Neck (cm)', type: 'number', defaultValue: 38, min: 20 },
      { name: 'height', label: 'Height (cm)', type: 'number', defaultValue: 170, min: 50 },
      { name: 'hip', label: 'Hip (cm, females only)', type: 'number', defaultValue: 95, min: 30 },
    ],
    calculate: (v) => {
      let bf: number;
      if (v.gender === 'male') {
        bf = 495 / (1.0324 - 0.19077 * Math.log10(v.waist - v.neck) + 0.15456 * Math.log10(v.height)) - 450;
      } else {
        bf = 495 / (1.29579 - 0.35004 * Math.log10(v.waist + v.hip - v.neck) + 0.22100 * Math.log10(v.height)) - 450;
      }
      bf = Math.max(0, bf);
      let category = '';
      if (v.gender === 'male') {
        if (bf < 6) category = 'Essential Fat';
        else if (bf < 14) category = 'Athletic';
        else if (bf < 18) category = 'Fitness';
        else if (bf < 25) category = 'Average';
        else category = 'Above Average';
      } else {
        if (bf < 14) category = 'Essential Fat';
        else if (bf < 21) category = 'Athletic';
        else if (bf < 25) category = 'Fitness';
        else if (bf < 32) category = 'Average';
        else category = 'Above Average';
      }
      return [
        { label: 'Body Fat', value: bf.toFixed(1), suffix: '%', highlight: true },
        { label: 'Category', value: category },
      ];
    },
    formula: 'US Navy Method: BF% = 495 / (1.0324 - 0.19077×log10(waist-neck) + 0.15456×log10(height)) - 450',
    formulaExplanation: 'Uses logarithmic body circumference measurements. Different formulas for male and female.',
    example: { input: 'Male, Waist: 85cm, Neck: 38cm, Height: 170cm', output: 'Body Fat: ~18.5%' },
    faqs: [
      { question: 'How accurate is this method?', answer: 'The US Navy method has an accuracy of about ±3-4%. For more precise measurements, consider DEXA scans or hydrostatic weighing.' },
    ],
    relatedSlugs: ['bmi-calculator', 'ideal-weight-calculator', 'bmr-calculator'],
  },
  {
    slug: 'ideal-weight-calculator',
    title: 'Ideal Weight Calculator',
    description: 'Find your ideal body weight based on height and gender using multiple formulas.',
    category: 'health',
    icon: 'Target',
    keywords: ['ideal weight calculator', 'healthy weight calculator', 'ideal body weight'],
    fields: [
      { name: 'height', label: 'Height (cm)', type: 'number', defaultValue: 170, min: 100, max: 250 },
      { name: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] },
    ],
    calculate: (v) => {
      const inches = v.height / 2.54;
      const over5ft = Math.max(0, inches - 60);
      let robinson, miller, devine;
      if (v.gender === 'male') {
        robinson = 52 + 1.9 * over5ft;
        miller = 56.2 + 1.41 * over5ft;
        devine = 50 + 2.3 * over5ft;
      } else {
        robinson = 49 + 1.7 * over5ft;
        miller = 53.1 + 1.36 * over5ft;
        devine = 45.5 + 2.3 * over5ft;
      }
      const bmiLow = 18.5 * Math.pow(v.height / 100, 2);
      const bmiHigh = 24.9 * Math.pow(v.height / 100, 2);
      return [
        { label: 'Robinson Formula', value: robinson.toFixed(1), suffix: ' kg', highlight: true },
        { label: 'Miller Formula', value: miller.toFixed(1), suffix: ' kg' },
        { label: 'Devine Formula', value: devine.toFixed(1), suffix: ' kg' },
        { label: 'Healthy BMI Range', value: `${bmiLow.toFixed(1)} - ${bmiHigh.toFixed(1)}`, suffix: ' kg' },
      ];
    },
    formula: 'Robinson: Male = 52 + 1.9 × (inches over 5ft)',
    formulaExplanation: 'Multiple medical formulas estimate ideal weight differently. The healthy BMI range (18.5-24.9) gives an additional reference.',
    example: { input: 'Male, Height: 170 cm', output: 'Robinson: 66.5 kg | Miller: 68.8 kg' },
    faqs: [
      { question: 'Which formula is most accurate?', answer: 'No single formula is perfect. The Robinson formula is commonly used in clinical settings. Consider your body frame and muscle mass along with these estimates.' },
    ],
    relatedSlugs: ['bmi-calculator', 'body-fat-calculator', 'calorie-calculator'],
  },
  {
    slug: 'calorie-calculator',
    title: 'Calorie Calculator',
    description: 'Calculate daily calorie needs based on your age, gender, weight, height and activity level.',
    category: 'health',
    icon: 'Utensils',
    keywords: ['calorie calculator', 'daily calorie intake', 'calorie requirement calculator India'],
    fields: [
      { name: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70, min: 1 },
      { name: 'height', label: 'Height (cm)', type: 'number', defaultValue: 170, min: 50 },
      { name: 'age', label: 'Age', type: 'number', defaultValue: 30, min: 1, max: 120 },
      { name: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] },
      { name: 'activity', label: 'Activity Level', type: 'select', defaultValue: 1.55, options: [{ label: 'Sedentary', value: 1.2 }, { label: 'Lightly Active', value: 1.375 }, { label: 'Moderately Active', value: 1.55 }, { label: 'Very Active', value: 1.725 }] },
    ],
    calculate: (v) => {
      let bmr: number;
      if (v.gender === 'male') bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age + 5;
      else bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age - 161;
      const tdee = bmr * Number(v.activity);
      return [
        { label: 'Daily Calories (Maintain)', value: Math.round(tdee).toLocaleString('en-IN'), suffix: ' cal', highlight: true },
        { label: 'Weight Loss (0.5 kg/week)', value: Math.round(tdee - 500).toLocaleString('en-IN'), suffix: ' cal' },
        { label: 'Weight Gain (0.5 kg/week)', value: Math.round(tdee + 500).toLocaleString('en-IN'), suffix: ' cal' },
        { label: 'BMR', value: Math.round(bmr).toLocaleString('en-IN'), suffix: ' cal' },
      ];
    },
    formula: 'TDEE = BMR × Activity Factor',
    formulaExplanation: 'BMR is calculated using the Mifflin-St Jeor equation, then multiplied by activity factor to get total daily energy expenditure.',
    example: { input: 'Male, 70kg, 170cm, 30yo, Moderately Active', output: 'Maintenance: 2,584 cal/day' },
    faqs: [
      { question: 'How many calories should I eat per day?', answer: 'This varies by individual. An average adult male needs 2,000-2,500 calories and female needs 1,600-2,000 calories per day, depending on activity level.' },
    ],
    relatedSlugs: ['bmr-calculator', 'bmi-calculator', 'water-intake-calculator'],
  },
  {
    slug: 'water-intake-calculator',
    title: 'Water Intake Calculator',
    description: 'Calculate your daily water intake requirement based on weight, activity level and climate.',
    category: 'health',
    icon: 'Droplets',
    keywords: ['water intake calculator', 'daily water requirement', 'how much water to drink'],
    fields: [
      { name: 'weight', label: 'Weight (kg)', type: 'number', defaultValue: 70, min: 1 },
      { name: 'activity', label: 'Activity Level', type: 'select', defaultValue: 'moderate', options: [{ label: 'Sedentary', value: 'sedentary' }, { label: 'Moderate', value: 'moderate' }, { label: 'Active', value: 'active' }, { label: 'Very Active', value: 'very-active' }] },
      { name: 'climate', label: 'Climate', type: 'select', defaultValue: 'hot', options: [{ label: 'Cool', value: 'cool' }, { label: 'Moderate', value: 'moderate' }, { label: 'Hot (India)', value: 'hot' }] },
    ],
    calculate: (v) => {
      let base = v.weight * 35; // ml per kg
      const activityMultiplier: Record<string, number> = { sedentary: 1, moderate: 1.2, active: 1.4, 'very-active': 1.6 };
      const climateMultiplier: Record<string, number> = { cool: 0.9, moderate: 1, hot: 1.2 };
      const total = base * (activityMultiplier[v.activity] || 1) * (climateMultiplier[v.climate] || 1);
      return [
        { label: 'Daily Water Intake', value: (total / 1000).toFixed(1), suffix: ' litres', highlight: true },
        { label: 'In Glasses (250ml)', value: Math.ceil(total / 250), suffix: ' glasses' },
        { label: 'In ml', value: Math.round(total).toLocaleString('en-IN'), suffix: ' ml' },
      ];
    },
    formula: 'Water (ml) = Weight × 35 × Activity Factor × Climate Factor',
    formulaExplanation: 'Base requirement is 35ml per kg of body weight, adjusted for activity and climate conditions.',
    example: { input: 'Weight: 70kg | Activity: Moderate | Climate: Hot', output: 'Daily: 3.5 litres (14 glasses)' },
    faqs: [
      { question: 'How much water should I drink in India?', answer: 'In India\'s hot climate, you should drink 3-4 litres of water daily. This increases during summer months and with physical activity.' },
    ],
    relatedSlugs: ['calorie-calculator', 'bmi-calculator'],
  },
  {
    slug: 'pregnancy-calculator',
    title: 'Pregnancy Calculator',
    description: 'Calculate your expected due date, current pregnancy week, and trimester based on your last menstrual period.',
    category: 'health',
    icon: 'Baby',
    keywords: ['pregnancy calculator', 'due date calculator', 'pregnancy week calculator India'],
    fields: [
      { name: 'lmp', label: 'Last Menstrual Period (LMP)', type: 'date', defaultValue: '' },
    ],
    calculate: (v) => {
      if (!v.lmp) return [{ label: 'Please enter your LMP date', value: '', highlight: true }];
      const lmpDate = new Date(v.lmp);
      const dueDate = new Date(lmpDate);
      dueDate.setDate(dueDate.getDate() + 280);
      const today = new Date();
      const diffDays = Math.floor((today.getTime() - lmpDate.getTime()) / (1000 * 60 * 60 * 24));
      const weeks = Math.floor(diffDays / 7);
      const days = diffDays % 7;
      let trimester = '1st';
      if (weeks >= 28) trimester = '3rd';
      else if (weeks >= 14) trimester = '2nd';
      return [
        { label: 'Expected Due Date', value: dueDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), highlight: true },
        { label: 'Current Week', value: `${weeks} weeks, ${days} days` },
        { label: 'Trimester', value: trimester },
        { label: 'Days Remaining', value: Math.max(0, 280 - diffDays) },
      ];
    },
    formula: 'Due Date = LMP + 280 days (40 weeks)',
    formulaExplanation: 'Based on Naegele\'s rule: add 280 days to the first day of the last menstrual period.',
    example: { input: 'LMP: January 1, 2026', output: 'Due Date: October 8, 2026' },
    faqs: [
      { question: 'How is the due date calculated?', answer: 'The due date is calculated by adding 280 days (40 weeks) to the first day of your last menstrual period (LMP). This is known as Naegele\'s rule.' },
      { question: 'How accurate is this calculator?', answer: 'Only about 5% of babies are born on their exact due date. Most births occur within 2 weeks before or after the estimated due date.' },
    ],
    relatedSlugs: ['ovulation-calculator', 'age-calculator'],
  },
  {
    slug: 'ovulation-calculator',
    title: 'Ovulation Calculator',
    description: 'Calculate your ovulation date and fertile window to plan or prevent pregnancy.',
    category: 'health',
    icon: 'CalendarHeart',
    keywords: ['ovulation calculator', 'fertile window calculator', 'ovulation date calculator India'],
    fields: [
      { name: 'lmp', label: 'First Day of Last Period', type: 'date', defaultValue: '' },
      { name: 'cycle', label: 'Average Cycle Length (days)', type: 'number', defaultValue: 28, min: 21, max: 45 },
    ],
    calculate: (v) => {
      if (!v.lmp) return [{ label: 'Please enter your last period date', value: '', highlight: true }];
      const lmpDate = new Date(v.lmp);
      const ovulationDate = new Date(lmpDate);
      ovulationDate.setDate(ovulationDate.getDate() + v.cycle - 14);
      const fertileStart = new Date(ovulationDate);
      fertileStart.setDate(fertileStart.getDate() - 5);
      const fertileEnd = new Date(ovulationDate);
      fertileEnd.setDate(fertileEnd.getDate() + 1);
      const nextPeriod = new Date(lmpDate);
      nextPeriod.setDate(nextPeriod.getDate() + v.cycle);
      const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      return [
        { label: 'Estimated Ovulation Date', value: fmt(ovulationDate), highlight: true },
        { label: 'Fertile Window', value: `${fmt(fertileStart)} - ${fmt(fertileEnd)}` },
        { label: 'Next Period', value: fmt(nextPeriod) },
      ];
    },
    formula: 'Ovulation Day = LMP + Cycle Length - 14',
    formulaExplanation: 'Ovulation typically occurs 14 days before the next period. The fertile window is 5 days before to 1 day after ovulation.',
    example: { input: 'LMP: Jan 1, 2026 | Cycle: 28 days', output: 'Ovulation: Jan 15 | Fertile: Jan 10-16' },
    faqs: [
      { question: 'What is ovulation?', answer: 'Ovulation is when a mature egg is released from the ovary. It typically occurs about 14 days before your next period and is the most fertile time.' },
    ],
    relatedSlugs: ['pregnancy-calculator', 'age-calculator'],
  },
];
