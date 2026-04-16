export interface CalculatorField {
  name: string;
  label: string;
  type: 'number' | 'select' | 'date' | 'text';
  defaultValue?: any;
  placeholder?: string;
  options?: { label: string; value: string | number }[];
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  prefix?: string;
}

export interface CalculatorResult {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  highlight?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CalculatorConfig {
  slug: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  keywords: string[];
  fields: CalculatorField[];
  calculate: (values: Record<string, any>) => CalculatorResult[];
  formula: string;
  formulaExplanation: string;
  example: { input: string; output: string };
  faqs: FAQ[];
  relatedSlugs?: string[];
}

export interface Category {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  relatedCalculators: string[];
  content: string;
  publishedDate: string;
}
