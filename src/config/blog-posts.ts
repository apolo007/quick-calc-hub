import { BlogPost } from '@/types/calculator';

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-emi-is-calculated',
    title: 'How EMI is Calculated — Complete Guide for Indian Borrowers',
    metaDescription: 'Learn how EMI is calculated for home loans, car loans and personal loans in India. Understand the formula, factors and tips to reduce your EMI.',
    category: 'finance',
    relatedCalculators: ['emi-calculator', 'loan-calculator', 'loan-eligibility-calculator'],
    publishedDate: '2026-01-15',
    content: `# How EMI is Calculated — Complete Guide for Indian Borrowers

EMI (Equated Monthly Installment) is the fixed amount you pay to your bank every month to repay a loan. Understanding how EMI works helps you make informed borrowing decisions.

## The EMI Formula

The standard EMI formula used by all banks in India is:

**EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)**

Where:
- **P** = Principal loan amount
- **r** = Monthly interest rate (annual rate / 12 / 100)
- **n** = Total number of monthly installments

## How Indian Banks Calculate EMI

Indian banks use the **reducing balance method**, where interest is calculated on the outstanding principal each month. This means:

1. In the early months, a larger portion of your EMI goes toward interest
2. As you repay principal, the interest component reduces
3. Toward the end of the loan, most of your EMI goes toward principal

## Factors That Affect Your EMI

### 1. Loan Amount
The higher the loan amount, the higher your EMI. A ₹50 lakh home loan at 8.5% for 20 years has an EMI of ₹43,391.

### 2. Interest Rate
Even a 0.5% difference matters significantly over long tenures. A ₹50 lakh loan at 8% vs 8.5% for 20 years differs by ₹1,600/month.

### 3. Loan Tenure
Longer tenure means lower EMI but higher total interest. A ₹50 lakh loan at 8.5%:
- 15 years: EMI ₹49,242 | Total Interest: ₹38.6 lakhs
- 20 years: EMI ₹43,391 | Total Interest: ₹54.1 lakhs
- 25 years: EMI ₹40,263 | Total Interest: ₹70.8 lakhs

## Tips to Reduce Your EMI

1. **Improve your credit score** to negotiate better rates (750+)
2. **Make prepayments** whenever you have surplus funds
3. **Compare lenders** — rates can vary by 1-2% between banks
4. **Consider balance transfer** if better rates are available
5. **Choose the right tenure** — balance between affordable EMI and total cost

## Use Our EMI Calculator

Try our [EMI Calculator](/calculator/emi-calculator) to instantly calculate your monthly installment for any loan amount, rate and tenure.`,
  },
  {
    slug: 'what-is-sip-investment',
    title: 'What is SIP Investment? A Beginner\'s Guide for Indians',
    metaDescription: 'Learn what SIP (Systematic Investment Plan) is, how it works, benefits, and how to start SIP investment in India. Complete beginner guide.',
    category: 'finance',
    relatedCalculators: ['sip-calculator', 'compound-interest-calculator', 'investment-growth-calculator'],
    publishedDate: '2026-01-20',
    content: `# What is SIP Investment? A Beginner's Guide

SIP (Systematic Investment Plan) is one of the most popular and disciplined ways to invest in mutual funds in India. It allows you to invest a fixed amount regularly.

## How SIP Works

1. **Choose a mutual fund** based on your goals and risk appetite
2. **Set a monthly amount** (as low as ₹500)
3. **Money is auto-debited** from your bank account on a fixed date
4. **Units are purchased** at the current NAV (Net Asset Value)
5. **Over time**, you accumulate units through market ups and downs

## Benefits of SIP

### Rupee Cost Averaging
When markets fall, your fixed SIP amount buys more units. When markets rise, it buys fewer. Over time, this averages out the purchase cost.

### Power of Compounding
A ₹5,000 monthly SIP at 12% for:
- 10 years = ₹11.6 lakhs (invested ₹6 lakhs)
- 20 years = ₹49.9 lakhs (invested ₹12 lakhs)
- 30 years = ₹1.76 crore (invested ₹18 lakhs)

### Discipline
SIP automates investing, removing emotional decision-making from the equation.

## How to Start SIP in India

1. Complete KYC (Aadhaar + PAN based)
2. Choose a mutual fund platform (Groww, Zerodha, Kuvera)
3. Select a fund matching your goals
4. Set up auto-debit SIP

## Calculate Your SIP Returns

Use our [SIP Calculator](/calculator/sip-calculator) to see how your investments can grow over time.`,
  },
  {
    slug: 'gst-explained-india',
    title: 'GST Explained: Complete Guide to Goods and Services Tax in India',
    metaDescription: 'Understand GST in India — slabs, CGST, SGST, IGST, how it works and how to calculate GST. Complete guide with examples.',
    category: 'finance',
    relatedCalculators: ['gst-calculator', 'sales-tax-calculator'],
    publishedDate: '2026-02-01',
    content: `# GST Explained: Complete Guide for India

GST (Goods and Services Tax) replaced multiple indirect taxes in India on July 1, 2017. It's a comprehensive, multi-stage, destination-based tax.

## GST Slabs in India

| Rate | Items |
|------|-------|
| 0% | Essential food items, healthcare, education |
| 5% | Common use items, transport, small restaurants |
| 12% | Processed food, business class air tickets |
| 18% | Most goods and services (default slab) |
| 28% | Luxury items, automobiles, tobacco |

## Types of GST

- **CGST**: Central GST — goes to central government
- **SGST**: State GST — goes to state government  
- **IGST**: Integrated GST — for inter-state transactions

For intra-state sales, CGST + SGST apply (each half of total GST). For inter-state sales, IGST applies.

## How to Calculate GST

### Adding GST (Exclusive)
If a product costs ₹10,000 and GST is 18%:
- GST = ₹10,000 × 18% = ₹1,800
- CGST = ₹900, SGST = ₹900
- Total = ₹11,800

### Extracting GST (Inclusive)
If total price is ₹11,800 including 18% GST:
- Original = ₹11,800 / 1.18 = ₹10,000
- GST = ₹1,800

Use our [GST Calculator](/calculator/gst-calculator) for instant GST calculations.`,
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find(b => b.slug === slug);
