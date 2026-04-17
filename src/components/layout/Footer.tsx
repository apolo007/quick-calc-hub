import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { categories } from '@/config/categories';

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-muted/20 mt-24 overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="container relative py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 font-bold text-lg mb-4">
              <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="gradient-text font-extrabold tracking-tight">CalcVerse</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Free online calculators for every need. Fast, accurate & beautifully designed tools for finance, health, math and more.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="space-y-2.5">
              {categories.slice(0, 5).map(c => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">More</h3>
            <ul className="space-y-2.5">
              {categories.slice(5).map(c => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider">Popular</h3>
            <ul className="space-y-2.5">
              {['emi-calculator','sip-calculator','bmi-calculator','gst-calculator','percentage-calculator'].map(s => (
                <li key={s}><Link to={`/calculator/${s}`} className="text-sm text-muted-foreground hover:text-primary transition-colors capitalize">{s.replace(/-/g,' ').replace(' calculator', '')}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} CalcVerse. All rights reserved.</span>
          <span>Made with ♥ in India</span>
        </div>
      </div>
    </footer>
  );
}
