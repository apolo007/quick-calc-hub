import { CalculatorConfig } from '@/types/calculator';
import { financeCalculators } from '@/config/calculators/finance';
import { healthCalculators } from '@/config/calculators/health';
import { mathCalculators } from '@/config/calculators/math';
import { dailyLifeCalculators } from '@/config/calculators/daily-life';
import { constructionCalculators } from '@/config/calculators/construction';
import { techCalculators } from '@/config/calculators/tech';
import { educationCalculators } from '@/config/calculators/education';
import { ecommerceCalculators } from '@/config/calculators/ecommerce';
import { advancedCalculators } from '@/config/calculators/advanced';
import { miscellaneousCalculators } from '@/config/calculators/miscellaneous';

export const allCalculators: CalculatorConfig[] = [
  ...financeCalculators,
  ...healthCalculators,
  ...mathCalculators,
  ...dailyLifeCalculators,
  ...constructionCalculators,
  ...techCalculators,
  ...educationCalculators,
  ...ecommerceCalculators,
  ...advancedCalculators,
  ...miscellaneousCalculators,
];

export const getCalculatorBySlug = (slug: string) => allCalculators.find(c => c.slug === slug);
export const getCalculatorsByCategory = (category: string) => allCalculators.filter(c => c.category === category);
export const searchCalculators = (query: string) => {
  const q = query.toLowerCase();
  return allCalculators.filter(c =>
    c.title.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.keywords.some(k => k.toLowerCase().includes(q))
  );
};
