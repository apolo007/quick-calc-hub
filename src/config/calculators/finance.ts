import { CalculatorConfig } from '@/types/calculator';

export const financeCalculators: CalculatorConfig[] = [
  {
    slug: 'emi-calculator',
    title: 'EMI Calculator',
    description: 'Calculate your Equated Monthly Installment (EMI) for home loans, car loans and personal loans in India.',
    category: 'finance',
    icon: 'IndianRupee',
    keywords: ['EMI calculator India', 'home loan EMI', 'car loan EMI calculator', 'monthly installment calculator'],
    fields: [
      { name: 'principal', label: 'Loan Amount (₹)', type: 'number', defaultValue: 1000000, min: 0 },
      { name: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 8.5, min: 0, max: 50, step: 0.1 },
      { name: 'tenure', label: 'Loan Tenure (Years)', type: 'number', defaultValue: 20, min: 1, max: 40 },
    ],
    calculate: (v) => {
      const r = v.rate / 12 / 100;
      const n = v.tenure * 12;
      if (r === 0) return [{ label: 'Monthly EMI', value: Math.round(v.principal / n), prefix: '₹', highlight: true }];
      const emi = v.principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      const total = emi * n;
      return [
        { label: 'Monthly EMI', value: Math.round(emi).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Interest Payable', value: Math.round(total - v.principal).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Amount Payable', value: Math.round(total).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Months', value: n },
      ];
    },
    formula: 'EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)',
    formulaExplanation: 'Where P = Principal loan amount, r = Monthly interest rate (annual rate / 12 / 100), n = Total number of monthly installments',
    example: { input: 'Loan: ₹10,00,000 | Rate: 8.5% | Tenure: 20 years', output: 'Monthly EMI: ₹8,678 | Total Interest: ₹10,82,720' },
    faqs: [
      { question: 'What is EMI?', answer: 'EMI stands for Equated Monthly Installment. It is the fixed amount you pay every month to repay your loan. Each EMI consists of a portion of the principal and the interest on the outstanding loan balance.' },
      { question: 'How is EMI calculated in India?', answer: 'EMI is calculated using the reducing balance method where EMI = P × r × (1+r)^n / ((1+r)^n - 1). Indian banks use this formula for home loans, car loans, and personal loans.' },
      { question: 'Does prepayment reduce EMI?', answer: 'Yes, making a prepayment reduces either your EMI amount or your loan tenure depending on the option you choose with your bank. Prepayment can save significant interest over the loan period.' },
    ],
    relatedSlugs: ['loan-calculator', 'compound-interest-calculator', 'sip-calculator'],
  },
  {
    slug: 'loan-calculator',
    title: 'Loan Calculator',
    description: 'Calculate total loan repayment, monthly payments and interest for any loan type in India.',
    category: 'finance',
    icon: 'Landmark',
    keywords: ['loan calculator India', 'personal loan calculator', 'home loan calculator'],
    fields: [
      { name: 'amount', label: 'Loan Amount (₹)', type: 'number', defaultValue: 500000, min: 0 },
      { name: 'rate', label: 'Interest Rate (% p.a.)', type: 'number', defaultValue: 10, min: 0, max: 50, step: 0.1 },
      { name: 'tenure', label: 'Tenure (Months)', type: 'number', defaultValue: 36, min: 1, max: 480 },
    ],
    calculate: (v) => {
      const r = v.rate / 12 / 100;
      const n = v.tenure;
      if (r === 0) return [{ label: 'Monthly Payment', value: Math.round(v.amount / n).toLocaleString('en-IN'), prefix: '₹', highlight: true }];
      const emi = v.amount * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      return [
        { label: 'Monthly Payment', value: Math.round(emi).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Interest', value: Math.round(emi * n - v.amount).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Repayment', value: Math.round(emi * n).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'EMI = P × r × (1+r)^n / ((1+r)^n - 1)',
    formulaExplanation: 'P = Principal, r = monthly interest rate, n = number of months',
    example: { input: 'Amount: ₹5,00,000 | Rate: 10% | Tenure: 36 months', output: 'Monthly: ₹16,134 | Total Interest: ₹80,816' },
    faqs: [
      { question: 'What types of loans can I calculate?', answer: 'This calculator works for personal loans, home loans, car loans, education loans, and any other fixed-rate loan.' },
      { question: 'What is a good loan interest rate in India?', answer: 'Home loans typically range 8-10%, personal loans 10-18%, and car loans 7-12% depending on the lender and your credit score.' },
    ],
    relatedSlugs: ['emi-calculator', 'simple-interest-calculator', 'loan-eligibility-calculator'],
  },
  {
    slug: 'sip-calculator',
    title: 'SIP Calculator',
    description: 'Calculate returns on your Systematic Investment Plan (SIP) with our free SIP calculator for mutual funds in India.',
    category: 'finance',
    icon: 'TrendingUp',
    keywords: ['SIP calculator India', 'mutual fund SIP calculator', 'SIP return calculator 2026'],
    fields: [
      { name: 'monthly', label: 'Monthly SIP Amount (₹)', type: 'number', defaultValue: 5000, min: 100 },
      { name: 'rate', label: 'Expected Annual Return (%)', type: 'number', defaultValue: 12, min: 0, max: 50, step: 0.5 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', defaultValue: 10, min: 1, max: 40 },
    ],
    calculate: (v) => {
      const r = v.rate / 12 / 100;
      const n = v.years * 12;
      const invested = v.monthly * n;
      const futureValue = v.monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      return [
        { label: 'Total Investment', value: Math.round(invested).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Estimated Returns', value: Math.round(futureValue - invested).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Total Value', value: Math.round(futureValue).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Wealth Gained', value: ((futureValue / invested - 1) * 100).toFixed(1), suffix: '%' },
      ];
    },
    formula: 'FV = P × ((1 + r)^n - 1) / r × (1 + r)',
    formulaExplanation: 'P = Monthly SIP amount, r = Monthly rate of return, n = Total months',
    example: { input: 'SIP: ₹5,000/month | Return: 12% | Period: 10 years', output: 'Total Value: ₹11,61,695 | Investment: ₹6,00,000' },
    faqs: [
      { question: 'What is SIP?', answer: 'SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds. It helps in rupee cost averaging and building wealth over time.' },
      { question: 'What is a good SIP return rate?', answer: 'Equity mutual funds in India have historically delivered 12-15% returns over long periods. Debt funds return around 6-8%. Always consider your risk tolerance.' },
      { question: 'Can I change my SIP amount?', answer: 'Yes, most mutual fund houses allow you to increase, decrease, or pause your SIP. Some offer step-up SIPs that automatically increase investment annually.' },
    ],
    relatedSlugs: ['compound-interest-calculator', 'emi-calculator', 'investment-growth-calculator', 'cagr-calculator'],
  },
  {
    slug: 'compound-interest-calculator',
    title: 'Compound Interest Calculator',
    description: 'Calculate compound interest on your investments and savings with annual, quarterly or monthly compounding.',
    category: 'finance',
    icon: 'Percent',
    keywords: ['compound interest calculator India', 'CI calculator', 'compound interest formula'],
    fields: [
      { name: 'principal', label: 'Principal Amount (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'rate', label: 'Annual Interest Rate (%)', type: 'number', defaultValue: 8, min: 0, max: 100, step: 0.1 },
      { name: 'years', label: 'Time Period (Years)', type: 'number', defaultValue: 5, min: 1, max: 50 },
      { name: 'compound', label: 'Compounding Frequency', type: 'select', defaultValue: 12, options: [{ label: 'Monthly', value: 12 }, { label: 'Quarterly', value: 4 }, { label: 'Half-Yearly', value: 2 }, { label: 'Yearly', value: 1 }] },
    ],
    calculate: (v) => {
      const n = Number(v.compound);
      const amount = v.principal * Math.pow(1 + v.rate / (100 * n), n * v.years);
      const interest = amount - v.principal;
      return [
        { label: 'Total Amount', value: Math.round(amount).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Interest Earned', value: Math.round(interest).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Interest / Principal Ratio', value: ((interest / v.principal) * 100).toFixed(1), suffix: '%' },
      ];
    },
    formula: 'A = P × (1 + r/n)^(n×t)',
    formulaExplanation: 'P = Principal, r = Annual rate, n = Compounding frequency, t = Time in years',
    example: { input: 'Principal: ₹1,00,000 | Rate: 8% | Period: 5 years | Monthly compounding', output: 'Amount: ₹1,48,985 | Interest: ₹48,985' },
    faqs: [
      { question: 'What is compound interest?', answer: 'Compound interest is interest calculated on both the initial principal and the accumulated interest from previous periods. It makes your money grow faster than simple interest.' },
      { question: 'How does compounding frequency affect returns?', answer: 'More frequent compounding (monthly > quarterly > yearly) yields slightly higher returns because interest earns interest more often.' },
    ],
    relatedSlugs: ['simple-interest-calculator', 'sip-calculator', 'investment-growth-calculator'],
  },
  {
    slug: 'simple-interest-calculator',
    title: 'Simple Interest Calculator',
    description: 'Calculate simple interest on loans and deposits quickly with our free calculator.',
    category: 'finance',
    icon: 'Calculator',
    keywords: ['simple interest calculator', 'SI calculator', 'simple interest formula'],
    fields: [
      { name: 'principal', label: 'Principal (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'rate', label: 'Rate of Interest (% p.a.)', type: 'number', defaultValue: 7, min: 0, max: 100, step: 0.1 },
      { name: 'time', label: 'Time (Years)', type: 'number', defaultValue: 3, min: 0.1, max: 50, step: 0.5 },
    ],
    calculate: (v) => {
      const si = (v.principal * v.rate * v.time) / 100;
      return [
        { label: 'Simple Interest', value: Math.round(si).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Total Amount', value: Math.round(v.principal + si).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'SI = (P × R × T) / 100',
    formulaExplanation: 'P = Principal, R = Annual Rate, T = Time in years',
    example: { input: 'Principal: ₹1,00,000 | Rate: 7% | Time: 3 years', output: 'Interest: ₹21,000 | Total: ₹1,21,000' },
    faqs: [
      { question: 'What is simple interest?', answer: 'Simple interest is calculated only on the original principal amount, not on accumulated interest. Formula: SI = P × R × T / 100.' },
      { question: 'Where is simple interest used?', answer: 'Simple interest is commonly used in short-term loans, car loans, and some fixed deposits in India.' },
    ],
    relatedSlugs: ['compound-interest-calculator', 'loan-calculator'],
  },
  {
    slug: 'gst-calculator',
    title: 'GST Calculator',
    description: 'Calculate GST amount and total price with our free GST calculator for India. Supports all GST slabs: 5%, 12%, 18%, 28%.',
    category: 'finance',
    icon: 'Receipt',
    keywords: ['GST calculator India', 'GST calculator online', 'GST amount calculator 2026'],
    fields: [
      { name: 'amount', label: 'Amount (₹)', type: 'number', defaultValue: 10000, min: 0 },
      { name: 'gstRate', label: 'GST Rate', type: 'select', defaultValue: 18, options: [{ label: '5%', value: 5 }, { label: '12%', value: 12 }, { label: '18%', value: 18 }, { label: '28%', value: 28 }] },
      { name: 'type', label: 'Calculation Type', type: 'select', defaultValue: 'exclusive', options: [{ label: 'GST Exclusive (Add GST)', value: 'exclusive' }, { label: 'GST Inclusive (Extract GST)', value: 'inclusive' }] },
    ],
    calculate: (v) => {
      const rate = Number(v.gstRate);
      if (v.type === 'exclusive') {
        const gst = v.amount * rate / 100;
        return [
          { label: 'Original Amount', value: v.amount.toLocaleString('en-IN'), prefix: '₹' },
          { label: 'CGST (' + rate/2 + '%)', value: Math.round(gst / 2).toLocaleString('en-IN'), prefix: '₹' },
          { label: 'SGST (' + rate/2 + '%)', value: Math.round(gst / 2).toLocaleString('en-IN'), prefix: '₹' },
          { label: 'Total GST', value: Math.round(gst).toLocaleString('en-IN'), prefix: '₹', highlight: true },
          { label: 'Total Amount with GST', value: Math.round(v.amount + gst).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        ];
      } else {
        const original = v.amount / (1 + rate / 100);
        const gst = v.amount - original;
        return [
          { label: 'Original Amount (excl. GST)', value: Math.round(original).toLocaleString('en-IN'), prefix: '₹', highlight: true },
          { label: 'CGST (' + rate/2 + '%)', value: Math.round(gst / 2).toLocaleString('en-IN'), prefix: '₹' },
          { label: 'SGST (' + rate/2 + '%)', value: Math.round(gst / 2).toLocaleString('en-IN'), prefix: '₹' },
          { label: 'Total GST', value: Math.round(gst).toLocaleString('en-IN'), prefix: '₹' },
        ];
      }
    },
    formula: 'GST = Amount × Rate / 100 (Exclusive) | Original = Amount / (1 + Rate/100) (Inclusive)',
    formulaExplanation: 'For exclusive: GST is added to the base price. For inclusive: GST is extracted from the total price. CGST and SGST are each half of total GST.',
    example: { input: 'Amount: ₹10,000 | GST Rate: 18% | Type: Exclusive', output: 'GST: ₹1,800 | Total: ₹11,800' },
    faqs: [
      { question: 'What are GST slabs in India?', answer: 'India has four main GST slabs: 5%, 12%, 18%, and 28%. Essential items are taxed at lower rates while luxury items attract 28% GST.' },
      { question: 'What is the difference between CGST and SGST?', answer: 'CGST (Central GST) goes to the central government and SGST (State GST) goes to the state government. Both are equal halves of the total GST for intra-state transactions.' },
      { question: 'How do I calculate GST inclusive price?', answer: 'To find the original price from a GST-inclusive amount, divide by (1 + GST rate/100). For example, ₹11,800 at 18% GST: Original = 11800 / 1.18 = ₹10,000.' },
    ],
    relatedSlugs: ['sales-tax-calculator', 'discount-calculator', 'profit-margin-calculator'],
  },
  {
    slug: 'salary-calculator',
    title: 'Salary Calculator',
    description: 'Calculate your in-hand salary, CTC breakdown, and tax deductions with our India salary calculator for 2026.',
    category: 'finance',
    icon: 'Wallet',
    keywords: ['salary calculator India 2026', 'CTC to in-hand salary', 'take home salary calculator'],
    fields: [
      { name: 'ctc', label: 'Annual CTC (₹)', type: 'number', defaultValue: 1000000, min: 0 },
      { name: 'bonus', label: 'Annual Bonus (%)', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1 },
      { name: 'pf', label: 'PF Contribution (%)', type: 'number', defaultValue: 12, min: 0, max: 12, step: 1 },
    ],
    calculate: (v) => {
      const bonus = v.ctc * v.bonus / 100;
      const basic = (v.ctc - bonus) * 0.4;
      const hra = basic * 0.5;
      const pfEmployee = basic * v.pf / 100;
      const pfEmployer = basic * v.pf / 100;
      const monthlyGross = (v.ctc - bonus - pfEmployer) / 12;
      const monthlyPF = pfEmployee / 12;
      const monthlyInHand = monthlyGross - monthlyPF;
      return [
        { label: 'Monthly In-Hand (approx.)', value: Math.round(monthlyInHand).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Monthly Gross', value: Math.round(monthlyGross).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Basic Pay (Annual)', value: Math.round(basic).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'HRA (Annual)', value: Math.round(hra).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'PF (Employee + Employer)', value: Math.round(pfEmployee + pfEmployer).toLocaleString('en-IN'), prefix: '₹' },
        { label: 'Annual Bonus', value: Math.round(bonus).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'In-Hand = (CTC - Bonus - Employer PF) / 12 - Employee PF / 12',
    formulaExplanation: 'Basic = 40% of (CTC - Bonus). HRA = 50% of Basic. PF is calculated on Basic salary.',
    example: { input: 'CTC: ₹10,00,000 | Bonus: 10% | PF: 12%', output: 'Monthly In-Hand: ₹57,600 (approx.)' },
    faqs: [
      { question: 'What is CTC?', answer: 'CTC (Cost to Company) is the total amount a company spends on an employee per year, including salary, bonuses, PF, insurance, and other benefits.' },
      { question: 'How is in-hand salary different from CTC?', answer: 'In-hand salary is the amount you actually receive after deducting PF, professional tax, income tax, and other deductions from your gross salary.' },
    ],
    relatedSlugs: ['gst-calculator', 'emi-calculator', 'roi-calculator'],
  },
  {
    slug: 'roi-calculator',
    title: 'ROI Calculator',
    description: 'Calculate Return on Investment (ROI) to measure the profitability of your investments.',
    category: 'finance',
    icon: 'BarChart3',
    keywords: ['ROI calculator', 'return on investment calculator', 'investment return calculator India'],
    fields: [
      { name: 'invested', label: 'Amount Invested (₹)', type: 'number', defaultValue: 100000, min: 0 },
      { name: 'returned', label: 'Amount Returned (₹)', type: 'number', defaultValue: 150000, min: 0 },
      { name: 'years', label: 'Investment Period (Years)', type: 'number', defaultValue: 3, min: 0.1, max: 50, step: 0.5 },
    ],
    calculate: (v) => {
      const roi = ((v.returned - v.invested) / v.invested) * 100;
      const annualRoi = (Math.pow(v.returned / v.invested, 1 / v.years) - 1) * 100;
      return [
        { label: 'Total ROI', value: roi.toFixed(2), suffix: '%', highlight: true },
        { label: 'Annualized ROI', value: annualRoi.toFixed(2), suffix: '%' },
        { label: 'Net Profit', value: Math.round(v.returned - v.invested).toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'ROI = ((Gain - Cost) / Cost) × 100',
    formulaExplanation: 'Gain = Amount returned, Cost = Amount invested. Annualized ROI uses geometric mean.',
    example: { input: 'Invested: ₹1,00,000 | Returned: ₹1,50,000 | Period: 3 years', output: 'ROI: 50% | Annual: 14.47%' },
    faqs: [
      { question: 'What is a good ROI?', answer: 'A good ROI depends on the investment type. Stock markets in India average 12-15% annually. Fixed deposits offer 6-8%. Real estate can vary widely.' },
      { question: 'How is annualized ROI different from total ROI?', answer: 'Annualized ROI shows the equivalent annual return rate, making it easier to compare investments of different durations.' },
    ],
    relatedSlugs: ['cagr-calculator', 'sip-calculator', 'investment-growth-calculator'],
  },
  {
    slug: 'discount-calculator',
    title: 'Discount Calculator',
    description: 'Calculate discount amount, sale price, and savings with our quick discount calculator.',
    category: 'finance',
    icon: 'Tags',
    keywords: ['discount calculator', 'sale price calculator', 'percentage off calculator'],
    fields: [
      { name: 'price', label: 'Original Price (₹)', type: 'number', defaultValue: 5000, min: 0 },
      { name: 'discount', label: 'Discount (%)', type: 'number', defaultValue: 20, min: 0, max: 100, step: 1 },
    ],
    calculate: (v) => {
      const saved = v.price * v.discount / 100;
      return [
        { label: 'You Save', value: Math.round(saved).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Sale Price', value: Math.round(v.price - saved).toLocaleString('en-IN'), prefix: '₹', highlight: true },
        { label: 'Original Price', value: v.price.toLocaleString('en-IN'), prefix: '₹' },
      ];
    },
    formula: 'Discount = Price × Discount% / 100 | Sale Price = Price - Discount',
    formulaExplanation: 'Simply multiply the original price by the discount percentage and subtract from the original.',
    example: { input: 'Price: ₹5,000 | Discount: 20%', output: 'You Save: ₹1,000 | Sale Price: ₹4,000' },
    faqs: [
      { question: 'How do I calculate percentage discount?', answer: 'Multiply the original price by the discount percentage and divide by 100. Subtract the result from the original price to get the sale price.' },
    ],
    relatedSlugs: ['gst-calculator', 'profit-margin-calculator', 'percentage-calculator'],
  },
  {
    slug: 'currency-converter',
    title: 'Currency Converter',
    description: 'Quick currency conversion calculator with common exchange rates. Note: rates are approximate and for reference only.',
    category: 'finance',
    icon: 'ArrowLeftRight',
    keywords: ['currency converter India', 'INR to USD', 'dollar to rupee calculator'],
    fields: [
      { name: 'amount', label: 'Amount', type: 'number', defaultValue: 1000, min: 0 },
      { name: 'from', label: 'From Currency', type: 'select', defaultValue: 'INR', options: [{ label: 'INR (₹)', value: 'INR' }, { label: 'USD ($)', value: 'USD' }, { label: 'EUR (€)', value: 'EUR' }, { label: 'GBP (£)', value: 'GBP' }, { label: 'AED (د.إ)', value: 'AED' }] },
      { name: 'to', label: 'To Currency', type: 'select', defaultValue: 'USD', options: [{ label: 'INR (₹)', value: 'INR' }, { label: 'USD ($)', value: 'USD' }, { label: 'EUR (€)', value: 'EUR' }, { label: 'GBP (£)', value: 'GBP' }, { label: 'AED (د.إ)', value: 'AED' }] },
    ],
    calculate: (v) => {
      const rates: Record<string, number> = { INR: 1, USD: 83.5, EUR: 91, GBP: 106, AED: 22.7 };
      const inINR = v.amount * rates[v.from];
      const result = inINR / rates[v.to];
      return [
        { label: `${v.amount} ${v.from} =`, value: result.toFixed(2), suffix: ` ${v.to}`, highlight: true },
        { label: 'Exchange Rate', value: `1 ${v.from} = ${(rates[v.from] / rates[v.to]).toFixed(4)} ${v.to}` },
      ];
    },
    formula: 'Converted = Amount × (From Rate / To Rate)',
    formulaExplanation: 'Uses approximate cross-rates via INR. Rates are indicative and may vary from actual market rates.',
    example: { input: '1000 INR to USD', output: '≈ 11.98 USD (at ₹83.5/USD)' },
    faqs: [
      { question: 'Are these exchange rates live?', answer: 'No, these are approximate reference rates. For accurate live rates, please check with your bank or a forex provider.' },
      { question: 'How much is 1 USD in INR?', answer: 'As of early 2026, 1 USD is approximately ₹83-84 INR. Rates fluctuate daily based on market conditions.' },
    ],
    relatedSlugs: ['gst-calculator', 'discount-calculator'],
  },
];
