import { Link } from 'react-router-dom';
import { categories } from '@/config/categories';

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-3">Categories</h3>
            <ul className="space-y-1.5">
              {categories.slice(0, 5).map(c => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} className="text-sm text-muted-foreground hover:text-foreground">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">More Categories</h3>
            <ul className="space-y-1.5">
              {categories.slice(5).map(c => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} className="text-sm text-muted-foreground hover:text-foreground">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Popular</h3>
            <ul className="space-y-1.5">
              {['emi-calculator','sip-calculator','bmi-calculator','gst-calculator','percentage-calculator'].map(s => (
                <li key={s}><Link to={`/calculator/${s}`} className="text-sm text-muted-foreground hover:text-foreground capitalize">{s.replace(/-/g,' ')}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">About</h3>
            <p className="text-sm text-muted-foreground">CalcVerse — Free online calculators for every need. Fast, accurate & easy-to-use tools for finance, health, math and more.</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CalcVerse. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
