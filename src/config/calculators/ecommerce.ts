import { CalculatorConfig } from '@/types/calculator';

export const ecommerceCalculators: CalculatorConfig[] = [
  {
    slug: 'profit-margin-calculator',
    title: 'Profit Margin Calculator',
    description: 'Calculate profit margin, markup, and gross profit for your business or product.',
    category: 'ecommerce',
    icon: 'TrendingUp',
    keywords: ['profit margin calculator', 'markup calculator', 'gross profit calculator India'],
    fields: [
      { name: 'cost', label: 'Cost Price (₹)', type: 'number', defaultValue: 500, min: 0 },
      { name: 'selling', label: 'Selling Price (₹)', type: 'number', defaultValue: 800, min: 0 },
    ],
    calculate: (v) => {
      const profit = v.selling - v.cost;
      const margin = v.selling > 0 ? (profit / v.selling) * 100 : 0;
      const markup = v.cost > 0 ? (profit / v.cost) * 100 : 0;
      return [
        { label: 'Gross Profit', value: Math.round(profit).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Profit Margin', value: margin.toFixed(2), suffix: '%', highlight: true },
        { label: 'Markup', value: markup.toFixed(2), suffix: '%' },
        { label: 'Cost Price', value: v.cost.toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Selling Price', value: v.selling.toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Margin = (Profit / Selling Price) × 100 | Markup = (Profit / Cost) × 100',
    formulaExplanation: 'Margin is profit as percentage of selling price. Markup is profit as percentage of cost price.',
    example: { input: 'Cost: ₹500 | Selling: ₹800', output: 'Profit: ₹300 | Margin: 37.5% | Markup: 60%' },
    faqs: [
      { question: 'What is the difference between margin and markup?', answer: 'Margin is profit / selling price. Markup is profit / cost price. A 50% markup gives a 33.3% margin.' },
    ],
    relatedSlugs: ['break-even-calculator', 'gst-calculator', 'roi-calculator'],
  },
  {
    slug: 'break-even-calculator',
    title: 'Break-Even Calculator',
    description: 'Calculate the break-even point — how many units you need to sell to cover costs.',
    category: 'ecommerce',
    icon: 'Scale',
    keywords: ['break even calculator', 'break even point', 'break even analysis'],
    fields: [
      { name: 'fixedCosts', label: 'Fixed Costs (₹)', type: 'number', defaultValue: 50000, min: 0 },
      { name: 'pricePerUnit', label: 'Selling Price per Unit (₹)', type: 'number', defaultValue: 500, min: 0 },
      { name: 'costPerUnit', label: 'Variable Cost per Unit (₹)', type: 'number', defaultValue: 300, min: 0 },
    ],
    calculate: (v) => {
      const contribution = v.pricePerUnit - v.costPerUnit;
      if (contribution <= 0) return [{ label: 'Selling price must exceed variable cost', value: '', highlight: true }];
      const breakEvenUnits = Math.ceil(v.fixedCosts / contribution);
      const breakEvenRevenue = breakEvenUnits * v.pricePerUnit;
      return [
        { label: 'Break-Even Units', value: breakEvenUnits.toLocaleString('en-IN'), highlight: true },
        { label: 'Break-Even Revenue', value: Math.round(breakEvenRevenue).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Contribution Margin per Unit', value: contribution.toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Contribution Margin %', value: ((contribution / v.pricePerUnit) * 100).toFixed(1), suffix: '%' },
      ];
    },
    formula: 'Break-Even Units = Fixed Costs / (Selling Price - Variable Cost)',
    formulaExplanation: 'Divide total fixed costs by the contribution margin (selling price minus variable cost per unit).',
    example: { input: 'Fixed: ₹50,000 | Price: ₹500 | Variable: ₹300', output: 'Break-Even: 250 units | Revenue: ₹1,25,000' },
    faqs: [
      { question: 'What is break-even point?', answer: 'The break-even point is where total revenue equals total costs — no profit, no loss. Selling beyond this point generates profit.' },
    ],
    relatedSlugs: ['profit-margin-calculator', 'roi-calculator'],
  },
  {
    slug: 'sales-tax-calculator',
    title: 'Sales Tax Calculator',
    description: 'Calculate sales tax on purchases. Works for Indian GST and international sales tax.',
    category: 'ecommerce',
    icon: 'Receipt',
    keywords: ['sales tax calculator', 'tax calculator', 'price with tax calculator'],
    fields: [
      { name: 'price', label: 'Price Before Tax (₹)', type: 'number', defaultValue: 1000, min: 0 },
      { name: 'taxRate', label: 'Tax Rate (%)', type: 'number', defaultValue: 18, min: 0, max: 100, step: 0.1 },
    ],
    calculate: (v) => {
      const tax = v.price * v.taxRate / 100;
      return [
        { label: 'Tax Amount', value: Math.round(tax).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Price', value: Math.round(v.price + tax).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Pre-Tax Price', value: v.price.toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Tax Rate', value: v.taxRate, suffix: '%' },
      ];
    },
    formula: 'Tax = Price × Tax Rate / 100 | Total = Price + Tax',
    formulaExplanation: 'Multiply the pre-tax price by the tax rate percentage, then add to the original price.',
    example: { input: 'Price: ₹1,000 | Tax: 18%', output: 'Tax: ₹180 | Total: ₹1,180' },
    faqs: [
      { question: 'What GST rate should I use?', answer: 'India has 4 GST slabs: 5%, 12%, 18%, and 28%. Most goods and services fall under 18%. Essentials are at 5%, luxury items at 28%.' },
    ],
    relatedSlugs: ['gst-calculator', 'discount-calculator', 'profit-margin-calculator'],
  },
];
