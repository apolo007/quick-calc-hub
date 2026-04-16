import { Category } from '@/types/calculator';

export const categories: Category[] = [
  { slug: 'finance', title: 'Finance Calculators', description: 'EMI, SIP, loan, interest, tax and investment calculators for smart financial planning.', icon: 'IndianRupee', color: 'hsl(217 91% 53%)' },
  { slug: 'health', title: 'Health Calculators', description: 'BMI, BMR, calorie, body fat and wellness calculators for a healthier lifestyle.', icon: 'Heart', color: 'hsl(0 84% 60%)' },
  { slug: 'math', title: 'Math Calculators', description: 'Percentage, average, ratio, fraction and everyday math tools for quick answers.', icon: 'Calculator', color: 'hsl(262 83% 58%)' },
  { slug: 'daily-life', title: 'Daily Life Calculators', description: 'Age, date, tip, electricity bill and everyday utility calculators.', icon: 'Home', color: 'hsl(25 95% 53%)' },
  { slug: 'construction', title: 'Construction Calculators', description: 'Area, concrete, paint, tile and brick calculators for building projects.', icon: 'Hammer', color: 'hsl(45 93% 47%)' },
  { slug: 'tech', title: 'Tech Calculators', description: 'Binary, decimal, subnet, data storage and download time converters.', icon: 'Monitor', color: 'hsl(180 70% 40%)' },
  { slug: 'education', title: 'Education Calculators', description: 'GPA, CGPA and study planning tools for students.', icon: 'GraduationCap', color: 'hsl(280 70% 50%)' },
  { slug: 'ecommerce', title: 'E-commerce Calculators', description: 'Profit margin, break-even and sales tax calculators for business.', icon: 'ShoppingCart', color: 'hsl(340 75% 55%)' },
  { slug: 'advanced', title: 'Advanced Calculators', description: 'Inflation, CAGR, net worth and investment growth calculators.', icon: 'TrendingUp', color: 'hsl(150 60% 40%)' },
  { slug: 'miscellaneous', title: 'Miscellaneous Calculators', description: 'Fun and useful tools: random numbers, love calculator, numerology and more.', icon: 'Sparkles', color: 'hsl(200 70% 50%)' },
];

export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);
