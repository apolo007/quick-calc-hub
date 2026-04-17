import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getCalculatorsByCategory } from '@/lib/calculator-registry';
import { getCategoryBySlug } from '@/config/categories';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { getCategoryIcon, categoryGradients } from '@/lib/category-icons';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug || '');
  const calculators = getCalculatorsByCategory(slug || '');

  if (!category) return <div className="container py-12 text-center">Category not found.</div>;

  const Icon = getCategoryIcon(category.slug);
  const grad = categoryGradients[category.slug] || 'from-primary to-accent';

  return (
    <>
      <Helmet>
        <title>{category.title} - Free Online Tools | CalcVerse India</title>
        <meta name="description" content={category.description} />
      </Helmet>

      {/* Hero header */}
      <div className="relative overflow-hidden gradient-mesh border-b border-border/40">
        <div className="container py-12 max-w-5xl relative">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">{category.title}</span>
          </nav>
          <div className="flex items-start gap-5">
            <div className={`shrink-0 h-16 w-16 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-elegant`}>
              <Icon className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">{category.title}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">{category.description}</p>
              <div className="text-sm text-muted-foreground mt-2">{calculators.length} calculators</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-10 max-w-5xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map(c => (
            <Link key={c.slug} to={`/calculator/${c.slug}`} className="group relative overflow-hidden rounded-2xl bg-card border border-border/60 p-6 hover:shadow-card transition-smooth hover:-translate-y-0.5">
              <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full bg-gradient-to-br ${grad} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className={`relative h-10 w-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-4 shadow-md`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold relative mb-1.5">{c.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2 relative mb-3">{c.description}</p>
              <div className="flex items-center gap-1 text-sm font-medium text-primary relative">
                Open <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
