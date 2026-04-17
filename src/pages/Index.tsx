import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { allCalculators, searchCalculators, getCalculatorBySlug, getCalculatorsByCategory } from '@/lib/calculator-registry';
import { categories } from '@/config/categories';
import { useRecentCalculators } from '@/hooks/useRecentCalculators';
import { Input } from '@/components/ui/input';
import { Sparkles, Search, TrendingUp, Zap, Shield, ArrowRight, Calculator } from 'lucide-react';
import { useState } from 'react';

const categoryGradients: Record<string, string> = {
  finance: 'from-violet-500 to-purple-600',
  health: 'from-emerald-500 to-teal-600',
  math: 'from-blue-500 to-cyan-600',
  'daily-life': 'from-orange-500 to-pink-600',
  construction: 'from-amber-500 to-orange-600',
  tech: 'from-indigo-500 to-blue-600',
  education: 'from-pink-500 to-rose-600',
  ecommerce: 'from-green-500 to-emerald-600',
  advanced: 'from-fuchsia-500 to-purple-600',
  miscellaneous: 'from-cyan-500 to-blue-600',
};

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
      <section className="relative overflow-hidden gradient-mesh">
        {/* Floating orbs */}
        <div className="absolute top-20 -left-20 w-72 h-72 rounded-full gradient-primary opacity-20 blur-3xl animate-float" />
        <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-accent to-secondary opacity-20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="container relative py-20 md:py-32 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm font-medium">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>{allCalculators.length}+ Free Calculators · India Focused</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.05]">
            Calculators for
            <br />
            <span className="gradient-text">every need.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Lightning-fast, beautifully designed tools for finance, health, math, tech and more — all in one place.
          </p>

          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-0 gradient-primary rounded-2xl blur-2xl opacity-30" />
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Try 'EMI', 'BMI', 'GST'..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="pl-14 pr-4 h-16 text-base rounded-2xl bg-card/80 backdrop-blur-xl border-2 border-border/50 shadow-elegant focus-visible:border-primary"
              />
            </div>
            {searchResults.length > 0 && (
              <div className="mt-3 max-w-xl mx-auto glass rounded-2xl shadow-elegant text-left overflow-hidden">
                {searchResults.slice(0, 8).map(c => (
                  <Link key={c.slug} to={`/calculator/${c.slug}`} className="flex items-center justify-between px-5 py-3 hover:bg-accent/10 text-sm border-b border-border/40 last:border-0 transition-colors">
                    <span className="font-medium">{c.title}</span>
                    <span className="text-muted-foreground text-xs">{c.category}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-16">
            {[
              { icon: Zap, label: 'Instant', value: 'Results' },
              { icon: Shield, label: '100%', value: 'Free' },
              { icon: TrendingUp, label: '60+', value: 'Tools' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <s.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold">{s.label}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container py-16">
        {/* Recently Used */}
        {recent.length > 0 && (
          <section className="mb-16">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Recently used</h2>
                <p className="text-muted-foreground mt-1">Pick up where you left off</p>
              </div>
            </div>
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {recent.map(slug => {
                const c = getCalculatorBySlug(slug);
                if (!c) return null;
                const grad = categoryGradients[c.category] || 'from-primary to-accent';
                return (
                  <Link key={slug} to={`/calculator/${slug}`} className="group relative overflow-hidden rounded-2xl bg-card border border-border/60 p-5 hover:border-primary/50 transition-smooth hover:shadow-card hover:-translate-y-0.5">
                    <div className={`absolute -right-6 -top-6 w-20 h-20 rounded-full bg-gradient-to-br ${grad} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    <Calculator className="h-5 w-5 text-primary mb-3 relative" />
                    <div className="font-semibold text-sm relative">{c.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 capitalize relative">{c.category}</div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Featured */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured calculators</h2>
              <p className="text-muted-foreground mt-1">Our most popular tools, loved by thousands</p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((slug, i) => {
              const c = getCalculatorBySlug(slug);
              if (!c) return null;
              const grad = categoryGradients[c.category] || 'from-primary to-accent';
              return (
                <Link key={slug} to={`/calculator/${slug}`} className="group relative overflow-hidden rounded-3xl bg-card border border-border/60 p-7 hover:shadow-elegant transition-smooth hover:-translate-y-1">
                  <div className={`absolute -right-12 -top-12 w-40 h-40 rounded-full bg-gradient-to-br ${grad} opacity-10 group-hover:opacity-25 group-hover:scale-110 transition-all duration-500`} />
                  <div className={`relative h-12 w-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg`}>
                    <Calculator className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 relative">{c.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 relative mb-4">{c.description}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary relative">
                    Calculate now <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* All Categories */}
        {categories.map(cat => {
          const calcs = getCalculatorsByCategory(cat.slug);
          const grad = categoryGradients[cat.slug] || 'from-primary to-accent';
          return (
            <section key={cat.slug} className="mb-14" id={cat.slug}>
              <div className="flex items-end justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-lg`}>
                    <Calculator className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{cat.title}</h2>
                    <p className="text-sm text-muted-foreground">{calcs.length} calculators</p>
                  </div>
                </div>
                <Link to={`/category/${cat.slug}`} className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {calcs.map(c => (
                  <Link key={c.slug} to={`/calculator/${c.slug}`} className="group rounded-xl bg-card border border-border/50 p-4 hover:border-primary/40 hover:bg-accent/5 transition-smooth hover:-translate-y-0.5">
                    <div className="font-semibold text-sm group-hover:text-primary transition-colors">{c.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{c.description}</div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* CTA Banner */}
        <section className="relative overflow-hidden rounded-3xl gradient-hero p-10 md:p-16 text-center text-white mt-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_50%)]" />
          <div className="relative">
            <Sparkles className="h-10 w-10 mx-auto mb-4 opacity-90" />
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">{allCalculators.length}+ calculators. One platform.</h2>
            <p className="text-lg opacity-90 max-w-xl mx-auto">Trusted by thousands of users across India. Every tool is free, fast, and built to be the best.</p>
          </div>
        </section>
      </div>
    </>
  );
}
