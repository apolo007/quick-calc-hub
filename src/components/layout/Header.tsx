import { Link } from 'react-router-dom';
import { Sparkles, Search } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { searchCalculators } from '@/lib/calculator-registry';

export function Header() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchCalculators>>([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.length >= 2) {
      setResults(searchCalculators(q).slice(0, 6));
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-lg shrink-0 group">
          <div className="relative">
            <div className="absolute inset-0 gradient-primary rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="relative h-9 w-9 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
          <span className="hidden sm:inline gradient-text font-extrabold tracking-tight">CalcVerse</span>
        </Link>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search 60+ calculators..."
            value={query}
            onChange={e => handleSearch(e.target.value)}
            onBlur={() => setTimeout(() => setOpen(false), 200)}
            onFocus={() => query.length >= 2 && setOpen(true)}
            className="h-10 pl-9 bg-muted/50 border-border/50 focus-visible:bg-background"
          />
          {open && results.length > 0 && (
            <div className="absolute top-full mt-2 w-full glass rounded-xl shadow-elegant z-50 overflow-hidden">
              {results.map(c => (
                <button
                  key={c.slug}
                  className="w-full text-left px-4 py-2.5 hover:bg-accent/10 text-sm transition-colors flex justify-between items-center"
                  onClick={() => { navigate(`/calculator/${c.slug}`); setOpen(false); setQuery(''); }}
                >
                  <span className="font-medium">{c.title}</span>
                  <span className="text-muted-foreground text-xs">{c.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Link to="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2 hidden md:inline">Blog</Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
