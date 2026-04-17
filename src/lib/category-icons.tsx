import { IndianRupee, Heart, Calculator, Home, Hammer, Monitor, GraduationCap, ShoppingCart, TrendingUp, Sparkles, type LucideIcon } from 'lucide-react';

export const categoryIcons: Record<string, LucideIcon> = {
  finance: IndianRupee,
  health: Heart,
  math: Calculator,
  'daily-life': Home,
  construction: Hammer,
  tech: Monitor,
  education: GraduationCap,
  ecommerce: ShoppingCart,
  advanced: TrendingUp,
  miscellaneous: Sparkles,
};

export const categoryGradients: Record<string, string> = {
  finance: 'from-violet-500 to-purple-600',
  health: 'from-rose-500 to-pink-600',
  math: 'from-blue-500 to-cyan-600',
  'daily-life': 'from-orange-500 to-amber-600',
  construction: 'from-amber-500 to-yellow-600',
  tech: 'from-indigo-500 to-blue-600',
  education: 'from-fuchsia-500 to-purple-600',
  ecommerce: 'from-pink-500 to-rose-600',
  advanced: 'from-emerald-500 to-teal-600',
  miscellaneous: 'from-cyan-500 to-sky-600',
};

export function getCategoryIcon(slug: string): LucideIcon {
  return categoryIcons[slug] || Calculator;
}
