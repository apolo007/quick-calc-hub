import { CalculatorConfig } from '@/types/calculator';

export const advancedCalculators: CalculatorConfig[] = [
  {
    slug: 'inflation-calculator',
    title: 'Inflation Calculator',
    description: 'Calculate the future value of money after inflation or find equivalent purchasing power over time.',
    category: 'advanced',
    icon: 'TrendingDown',
    keywords: ['inflation calculator India', 'inflation rate calculator', 'purchasing power calculator'],
    fields: [
      { name: 'amount', label: 'Current Amount (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'rate', label: 'Annual Inflation Rate (%)', type: 'number', defaultValue: 6, min: 0, max: 50, step: 0.1 },
      { name: 'years', label: 'Number of Years', type: 'number', defaultValue: 10, min: 1, max: 50 },
    ],
    calculate: (v) => {
      const futureValue = v.amount * Math.pow(1 + v.rate / 100, v.years);
      const purchasingPower = v.amount / Math.pow(1 + v.rate / 100, v.years);
      return [
        { label: 'Equivalent Amount Needed', value: Math.round(futureValue).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Purchasing Power of ₹' + v.amount.toLocaleString('en-IN'), value: Math.round(purchasingPower).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Inflation Impact', value: ((futureValue / v.amount - 1) * 100).toFixed(1), suffix: '%' },
        { label: 'Value Lost to Inflation', value: Math.round(v.amount - purchasingPower).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Future Value = Amount × (1 + Rate)^Years',
    formulaExplanation: 'Compounding inflation shows how much more you\'ll need in the future to buy the same things you can buy today.',
    example: { input: 'Amount: ₹1,00,000 | Inflation: 6% | Years: 10', output: 'You\'ll need ₹1,79,085 in 10 years' },
    faqs: [
      { question: 'What is the average inflation rate in India?', answer: 'India\'s average inflation rate has been around 5-7% over the past decade. The RBI targets 4% with a ±2% band.' },
      { question: 'How does inflation affect savings?', answer: 'If your savings return less than inflation, your purchasing power decreases. At 6% inflation, ₹1 lakh today is worth only ₹55,839 in 10 years.' },
    ],
    relatedSlugs: ['cagr-calculator', 'sip-calculator', 'compound-interest-calculator'],
  },
  {
    slug: 'cagr-calculator',
    title: 'CAGR Calculator',
    description: 'Calculate Compound Annual Growth Rate (CAGR) to measure investment performance over time.',
    category: 'advanced',
    icon: 'LineChart',
    keywords: ['CAGR calculator', 'compound annual growth rate', 'CAGR formula'],
    fields: [
      { name: 'beginning', label: 'Beginning Value (₹)', type: 'number', defaultValue: 100000, min: 0.01 },
      { name: 'ending', label: 'Ending Value (₹)', type: 'number', defaultValue: 200000, min: 0 },
      { name: 'years', label: 'Number of Years', type: 'number', defaultValue: 5, min: 0.1, max: 100, step: 0.5 },
    ],
    calculate: (v) => {
      if (v.beginning <= 0) return [{ label: 'Beginning value must be > 0', value: '', highlight: true }];
      const cagr = (Math.pow(v.ending / v.beginning, 1 / v.years) - 1) * 100;
      const absoluteReturn = ((v.ending - v.beginning) / v.beginning) * 100;
      return [
        { label: 'CAGR', value: cagr.toFixed(2), suffix: '%', highlight: true },
        { label: 'Absolute Return', value: absoluteReturn.toFixed(2), suffix: '%' },
        { label: 'Total Growth', value: Math.round(v.ending - v.beginning).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'CAGR = (Ending Value / Beginning Value)^(1/Years) - 1',
    formulaExplanation: 'CAGR smooths out volatile returns to show the annualized growth rate of an investment.',
    example: { input: 'Start: ₹1,00,000 | End: ₹2,00,000 | Period: 5 years', output: 'CAGR: 14.87%' },
    faqs: [
      { question: 'What is CAGR?', answer: 'CAGR (Compound Annual Growth Rate) represents the constant rate at which an investment would have grown if it grew at a steady rate annually. It smooths out volatility.' },
      { question: 'Is CAGR same as average return?', answer: 'No. CAGR accounts for compounding while average return is a simple arithmetic mean. CAGR is more accurate for measuring investment performance.' },
    ],
    relatedSlugs: ['roi-calculator', 'sip-calculator', 'investment-growth-calculator'],
  },
  {
    slug: 'net-worth-calculator',
    title: 'Net Worth Calculator',
    description: 'Calculate your total net worth by summing assets and subtracting liabilities.',
    category: 'advanced',
    icon: 'Wallet',
    keywords: ['net worth calculator', 'net worth calculator India', 'calculate net worth'],
    fields: [
      { name: 'savings', label: 'Savings & FD (₹)', type: 'number', defaultValue: 500000, min: 0 },
      { name: 'investments', label: 'Investments (MF, Stocks) (₹)', type: 'number', defaultValue: 300000, min: 0 },
      { name: 'property', label: 'Property Value (₹)', type: 'number', defaultValue: 5000000, min: 0 },
      { name: 'other', label: 'Other Assets (₹)', type: 'number', defaultValue: 200000, min: 0 },
      { name: 'homeLoan', label: 'Home Loan Outstanding (₹)', type: 'number', defaultValue: 3000000, min: 0 },
      { name: 'otherLoans', label: 'Other Loans (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'creditCard', label: 'Credit Card Debt (₹)', type: 'number', defaultValue: 20000, min: 0 },
    ],
    calculate: (v) => {
      const totalAssets = v.savings + v.investments + v.property + v.other;
      const totalLiabilities = v.homeLoan + v.otherLoans + v.creditCard;
      const netWorth = totalAssets - totalLiabilities;
      return [
        { label: 'Net Worth', value: Math.round(netWorth).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Assets', value: Math.round(totalAssets).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Liabilities', value: Math.round(totalLiabilities).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Debt-to-Asset Ratio', value: totalAssets > 0 ? ((totalLiabilities / totalAssets) * 100).toFixed(1) : '0', suffix: '%' },
      ];
    },
    formula: 'Net Worth = Total Assets - Total Liabilities',
    formulaExplanation: 'Sum all your assets (savings, investments, property) and subtract all debts (loans, credit card).',
    example: { input: 'Assets: ₹60L | Liabilities: ₹31.2L', output: 'Net Worth: ₹28.8 Lakhs' },
    faqs: [
      { question: 'What should my net worth be?', answer: 'A common guideline: your net worth should be approximately your age × annual income / 10. Track it annually to measure financial progress.' },
    ],
    relatedSlugs: ['investment-growth-calculator', 'sip-calculator', 'retirement-calculator'],
  },
  {
    slug: 'investment-growth-calculator',
    title: 'Investment Growth Calculator',
    description: 'Project how your investments will grow over time with regular contributions and compound returns.',
    category: 'advanced',
    icon: 'Sprout',
    keywords: ['investment growth calculator', 'investment calculator India', 'wealth calculator'],
    fields: [
      { name: 'initial', label: 'Initial Investment (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'monthly', label: 'Monthly Contribution (₹)', type: 'number', defaultValue: 10000, min: 0 },
      { name: 'rate', label: 'Expected Annual Return (%)', type: 'number', defaultValue: 12, min: 0, max: 50, step: 0.5 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', defaultValue: 15, min: 1, max: 50 },
    ],
    calculate: (v) => {
      const r = v.rate / 12 / 100;
      const n = v.years * 12;
      const fvInitial = v.initial * Math.pow(1 + r, n);
      const fvMonthly = v.monthly > 0 ? v.monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : 0;
      const totalValue = fvInitial + fvMonthly;
      const totalInvested = v.initial + v.monthly * n;
      return [
        { label: 'Future Value', value: Math.round(totalValue).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Invested', value: Math.round(totalInvested).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Returns', value: Math.round(totalValue - totalInvested).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Wealth Multiplier', value: (totalValue / totalInvested).toFixed(2) + 'x' },
      ];
    },
    formula: 'FV = Initial × (1+r)^n + Monthly × ((1+r)^n - 1) / r × (1+r)',
    formulaExplanation: 'Combines compound growth of initial investment with future value of monthly contributions.',
    example: { input: 'Initial: ₹1L | Monthly: ₹10K | Return: 12% | Period: 15 years', output: 'Future Value: ₹56.8 Lakhs' },
    faqs: [
      { question: 'What return should I expect from investments?', answer: 'Equity mutual funds: 12-15% long-term. PPF: ~7%. FD: 6-8%. Gold: 8-10%. Returns vary and past performance doesn\'t guarantee future results.' },
    ],
    relatedSlugs: ['sip-calculator', 'cagr-calculator', 'compound-interest-calculator', 'retirement-calculator'],
  },
];
