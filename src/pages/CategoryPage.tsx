import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getCalculatorsByCategory } from '@/lib/calculator-registry';
import { getCategoryBySlug } from '@/config/categories';
import { Card, CardContent } from '@/components/ui/card';
import { Calculator, ChevronRight } from 'lucide-react';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug || '');
  const calculators = getCalculatorsByCategory(slug || '');

  if (!category) return <div className="container py-12 text-center">Category not found.</div>;

  return (
    <>
      <Helmet>
        <title>{category.title} - Free Online Tools | CalcVerse India</title>
        <meta name="description" content={category.description} />
      </Helmet>
      <div className="container py-8 max-w-5xl">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{category.title}</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">{category.title}</h1>
        <p className="text-muted-foreground mb-8">{category.description}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map(c => (
            <Link key={c.slug} to={`/calculator/${c.slug}`}>
              <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Calculator className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm">{c.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{c.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
