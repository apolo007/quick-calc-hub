import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { allCalculators, searchCalculators } from '@/lib/calculator-registry';
import { categories, getCategoryBySlug } from '@/config/categories';
import { useRecentCalculators } from '@/hooks/useRecentCalculators';
import { getCalculatorBySlug, getCalculatorsByCategory } from '@/lib/calculator-registry';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Calculator, Search } from 'lucide-react';
import { useState } from 'react';

export default function Index() {
  const [query, setQuery] = useState('');
  const { recent } = useRecentCalculators();
  const searchResults = query.length >= 2 ? searchCalculators(query) : [];
  const featured = ['emi-calculator', 'sip-calculator', 'bmi-calculator', 'gst-calculator', 'percentage-calculator', 'age-calculator'];

  return (
    <>
      <Helmet>
        <title>Free Online Calculators for Every Need | CalcVerse India 2026</title>
        <meta name="description" content="60+ free online calculators — EMI, SIP, BMI, GST, percentage, age & more. Fast, accurate, India-focused tools for finance, health, math and daily life." />
        <link rel="canonical" href="https://calcverse.in/" />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
        <div className="container text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Free Online Calculators for Every Need</h1>
          <p className="text-lg text-muted-foreground mb-8">Fast, Accurate & Easy-to-Use Tools — 60+ calculators for finance, health, math, tech and more.</p>
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search calculators... (e.g. EMI, BMI, GST)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
          {searchResults.length > 0 && (
            <div className="mt-2 max-w-lg mx-auto bg-card border rounded-lg shadow-lg text-left">
              {searchResults.slice(0, 8).map(c => (
                <Link key={c.slug} to={`/calculator/${c.slug}`} className="block px-4 py-2.5 hover:bg-accent text-sm border-b last:border-0">
                  <span className="font-medium">{c.title}</span>
                  <span className="text-muted-foreground text-xs ml-2">{c.category}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="container py-12">
        {/* Recently Used */}
        {recent.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Recently Used</h2>
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {recent.map(slug => {
                const c = getCalculatorBySlug(slug);
                if (!c) return null;
                return (
                  <Link key={slug} to={`/calculator/${slug}`} className="border rounded-lg p-4 hover:border-primary/50 hover:bg-accent/50 transition-colors">
                    <div className="font-medium text-sm">{c.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{c.category}</div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Featured */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Featured Calculators</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(slug => {
              const c = getCalculatorBySlug(slug);
              if (!c) return null;
              return (
                <Link key={slug} to={`/calculator/${slug}`}>
                  <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Calculator className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">{c.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{c.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* All Categories */}
        {categories.map(cat => {
          const calcs = getCalculatorsByCategory(cat.slug);
          return (
            <section key={cat.slug} className="mb-10" id={cat.slug}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{cat.title}</h2>
                <Link to={`/category/${cat.slug}`} className="text-sm text-primary hover:underline">View All →</Link>
              </div>
              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {calcs.map(c => (
                  <Link key={c.slug} to={`/calculator/${c.slug}`} className="border rounded-lg p-3 hover:border-primary/40 hover:bg-accent/50 transition-colors">
                    <div className="font-medium text-sm">{c.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{c.description}</div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Total count */}
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-lg font-medium">{allCalculators.length}+ Free Calculators</p>
          <p className="text-sm">Trusted by thousands of users across India</p>
        </div>
      </div>
    </>
  );
}
