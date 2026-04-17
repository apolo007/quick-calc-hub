import { useState, useEffect } from 'react';
import { CalculatorConfig } from '@/types/calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRecentCalculators } from '@/hooks/useRecentCalculators';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { generateMetaTitle, generateMetaDescription, generateWhatIs, generateHowItWorks, generateExampleSection, generateFAQSchema, generateWebAppSchema, generateBreadcrumbSchema, generateHowToSchema } from '@/lib/seo-content';
import { getCalculatorsByCategory, getCalculatorBySlug } from '@/lib/calculator-registry';
import { getCategoryBySlug } from '@/config/categories';
import { Share2, Save, ChevronRight } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { getCategoryIcon, categoryGradients } from '@/lib/category-icons';
import { EMIChart } from '@/components/calculator-charts/EMIChart';
import { SIPChart } from '@/components/calculator-charts/SIPChart';
import { CompoundChart } from '@/components/calculator-charts/CompoundChart';

export default function CalculatorPage({ config }: { config: CalculatorConfig }) {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    config.fields.forEach(f => { initial[f.name] = f.defaultValue ?? ''; });
    return initial;
  });
  const [results, setResults] = useState(config.calculate(values));
  const { addRecent } = useRecentCalculators();
  const [savedResults, setSavedResults] = useLocalStorage<any[]>('saved-results', []);

  useEffect(() => {
    const initial: Record<string, any> = {};
    config.fields.forEach(f => { initial[f.name] = f.defaultValue ?? ''; });
    setValues(initial);
    setResults(config.calculate(initial));
    addRecent(config.slug);
  }, [config.slug]);

  const handleChange = (name: string, value: any) => {
    const newValues = { ...values, [name]: value };
    setValues(newValues);
    try { setResults(config.calculate(newValues)); } catch { /* ignore */ }
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast({ title: 'Link copied!', description: 'Share this calculator with others.' });
  };

  const handleSave = () => {
    const entry = { slug: config.slug, title: config.title, results, date: new Date().toISOString() };
    setSavedResults(prev => [entry, ...prev].slice(0, 20));
    toast({ title: 'Results saved!', description: 'View saved results from the homepage.' });
  };

  const category = getCategoryBySlug(config.category);
  const related = (config.relatedSlugs || []).map(s => getCalculatorBySlug(s)).filter(Boolean);
  const sameCategory = getCalculatorsByCategory(config.category).filter(c => c.slug !== config.slug).slice(0, 4);
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: category?.title || config.category, url: `/category/${config.category}` },
    { name: config.title, url: `/calculator/${config.slug}` },
  ];

  return (
    <>
      <Helmet>
        <title>{generateMetaTitle(config)}</title>
        <meta name="description" content={generateMetaDescription(config)} />
        <meta name="keywords" content={config.keywords.join(', ')} />
        <link rel="canonical" href={`https://calcverse.in/calculator/${config.slug}`} />
        <script type="application/ld+json">{JSON.stringify(generateFAQSchema(config))}</script>
        <script type="application/ld+json">{JSON.stringify(generateWebAppSchema(config))}</script>
        <script type="application/ld+json">{JSON.stringify(generateBreadcrumbSchema(breadcrumbs))}</script>
        <script type="application/ld+json">{JSON.stringify(generateHowToSchema(config))}</script>
      </Helmet>

      {/* Hero header */}
      <div className="relative overflow-hidden gradient-mesh border-b border-border/40">
        <div className="container py-10 max-w-4xl relative">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to={`/category/${config.category}`} className="hover:text-primary transition-colors flex items-center gap-1.5">
              {(() => { const Icon = getCategoryIcon(config.category); return <Icon className="h-3.5 w-3.5" />; })()}
              {category?.title}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">{config.title}</span>
          </nav>
          <div className="flex items-start gap-5">
            {(() => {
              const Icon = getCategoryIcon(config.category);
              const grad = categoryGradients[config.category] || 'from-primary to-accent';
              return (
                <div className={`shrink-0 h-14 w-14 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-elegant`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
              );
            })()}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">{config.title}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">{config.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-10 max-w-4xl">
        {/* Calculator Card */}
        <Card className="mb-10 shadow-elegant border-border/60 overflow-hidden">
          <div className="h-1 gradient-primary" />
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-glow-pulse" />
              Calculate instantly
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2">
              {config.fields.map(field => (
                <div key={field.name}>
                  <Label htmlFor={field.name} className="text-sm font-medium">{field.label}</Label>
                  {field.type === 'select' ? (
                    <select
                      id={field.name}
                      value={values[field.name]}
                      onChange={e => handleChange(field.name, e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background mt-1.5 focus:border-primary focus:outline-none transition-colors"
                    >
                      {field.options?.map(opt => (
                        <option key={String(opt.value)} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  ) : field.type === 'date' ? (
                    <Input id={field.name} type="date" value={values[field.name]} onChange={e => handleChange(field.name, e.target.value)} className="mt-1.5 h-11" />
                  ) : field.type === 'text' ? (
                    <Input id={field.name} type="text" value={values[field.name]} placeholder={field.placeholder} onChange={e => handleChange(field.name, e.target.value)} className="mt-1.5 h-11" />
                  ) : (
                    <Input
                      id={field.name}
                      type="number"
                      value={values[field.name]}
                      min={field.min}
                      max={field.max}
                      step={field.step || 1}
                      placeholder={field.placeholder}
                      onChange={e => handleChange(field.name, parseFloat(e.target.value) || 0)}
                      className="mt-1.5 h-11"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Results */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {results.map((r, i) => (
                <div key={i} className={`rounded-2xl p-5 transition-smooth ${r.highlight ? 'gradient-primary text-primary-foreground shadow-glow' : 'bg-muted/60 border border-border/60'}`}>
                  <div className={`text-xs uppercase tracking-wider mb-1.5 ${r.highlight ? 'opacity-80' : 'text-muted-foreground'}`}>{r.label}</div>
                  <div className="text-2xl font-bold tracking-tight">
                    {r.prefix}{r.value}{r.suffix}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-6">
              <Button variant="outline" size="sm" onClick={handleShare} className="rounded-full"><Share2 className="h-4 w-4 mr-1" />Share</Button>
              <Button variant="outline" size="sm" onClick={handleSave} className="rounded-full"><Save className="h-4 w-4 mr-1" />Save Result</Button>
            </div>

            {/* Charts */}
            {config.slug === 'emi-calculator' && (
              <EMIChart principal={Number(values.principal) || 0} rate={Number(values.rate) || 0} tenure={Number(values.tenure) || 0} />
            )}
            {config.slug === 'loan-calculator' && (
              <EMIChart principal={Number(values.amount) || 0} rate={Number(values.rate) || 0} tenure={(Number(values.tenure) || 0) / 12} />
            )}
            {config.slug === 'sip-calculator' && (
              <SIPChart monthly={Number(values.monthly) || 0} rate={Number(values.rate) || 0} years={Number(values.years) || 0} />
            )}
            {config.slug === 'compound-interest-calculator' && (
              <CompoundChart principal={Number(values.principal) || 0} rate={Number(values.rate) || 0} years={Number(values.years) || 0} frequency={Number(values.compound) || 1} />
            )}
            {config.slug === 'simple-interest-calculator' && (
              <CompoundChart principal={Number(values.principal) || 0} rate={Number(values.rate) || 0} years={Number(values.time) || 0} frequency={1} />
            )}
          </CardContent>
        </Card>

        {/* SEO Content */}
        <div className="prose prose-sm dark:prose-invert max-w-none mb-8">
          <h2>What is {config.title}?</h2>
          <p>{generateWhatIs(config)}</p>
          <h2>How It Works</h2>
          <p>{generateHowItWorks(config)}</p>
          <h2>Formula</h2>
          <div className="bg-muted p-4 rounded-lg font-mono text-sm mb-4">{config.formula}</div>
          <p>{config.formulaExplanation}</p>
          <h2>Example</h2>
          <p>{generateExampleSection(config)}</p>
        </div>

        {/* FAQs */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {config.faqs.map((faq, i) => (
              <div key={i} className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Calculators */}
        {(related.length > 0 || sameCategory.length > 0) && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Related Calculators</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[...related, ...sameCategory].slice(0, 6).map(c => c && (
                <Link key={c.slug} to={`/calculator/${c.slug}`} className="border rounded-lg p-4 hover:border-primary/50 hover:bg-accent/50 transition-colors">
                  <div className="font-medium text-sm">{c.title}</div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{c.description}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
