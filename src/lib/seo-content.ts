import { CalculatorConfig } from '@/types/calculator';

export function generateMetaTitle(calc: CalculatorConfig): string {
  return `${calc.title} - Free Online ${calc.title} India 2026`;
}

export function generateMetaDescription(calc: CalculatorConfig): string {
  return calc.description.length > 155
    ? calc.description.substring(0, 152) + '...'
    : calc.description;
}

export function generateWhatIs(calc: CalculatorConfig): string {
  return `The ${calc.title} is a free online tool designed to help you ${calc.description.toLowerCase()} This calculator is especially useful for Indian users who need quick, accurate results without any manual computation. Whether you're a student, professional, or homemaker, this tool simplifies complex calculations into easy-to-understand results. Simply enter your values in the fields above and get instant results. Our ${calc.title.toLowerCase()} uses industry-standard formulas to ensure accuracy and reliability. It's completely free, requires no registration, and works on all devices including mobile phones and tablets.`;
}

export function generateHowItWorks(calc: CalculatorConfig): string {
  return `Using the ${calc.title} is straightforward. Enter the required values in the input fields provided above. The calculator processes your inputs using the formula: ${calc.formula}. ${calc.formulaExplanation}. The results are calculated instantly — no page reload needed. You can modify any input value and the results will update in real-time. This tool is designed for accuracy and ease of use, making it perfect for quick calculations on the go.`;
}

export function generateExampleSection(calc: CalculatorConfig): string {
  return `Here's a practical example of how to use the ${calc.title}:\n\n**Input:** ${calc.example.input}\n**Result:** ${calc.example.output}\n\nThis example demonstrates a typical use case. Try entering your own values to get personalized results tailored to your specific needs.`;
}

export function generateFullContent(calc: CalculatorConfig): string {
  return `${generateWhatIs(calc)}\n\n${generateHowItWorks(calc)}\n\n${generateExampleSection(calc)}`;
}

export function generateFAQSchema(calc: CalculatorConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: calc.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function generateWebAppSchema(calc: CalculatorConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    description: calc.description,
    url: `https://calcverse.in/calculator/${calc.slug}`,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };
}

export function generateBreadcrumbSchema(crumbs: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

export function generateHowToSchema(calc: CalculatorConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to use ${calc.title}`,
    description: calc.description,
    step: calc.fields.map((field, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: `Enter ${field.label}`,
      text: `Enter the value for ${field.label} in the input field.`,
    })),
  };
}
