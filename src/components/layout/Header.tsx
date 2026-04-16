import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';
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
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <Calculator className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline">CalcVerse</span>
        </Link>
        <div className="relative flex-1 max-w-md">
          <Input
            placeholder="Search calculators..."
            value={query}
            onChange={e => handleSearch(e.target.value)}
            onBlur={() => setTimeout(() => setOpen(false), 200)}
            onFocus={() => query.length >= 2 && setOpen(true)}
            className="h-9"
          />
          {open && results.length > 0 && (
            <div className="absolute top-full mt-1 w-full bg-card border rounded-md shadow-lg z-50">
              {results.map(c => (
                <button key={c.slug} className="w-full text-left px-3 py-2 hover:bg-accent text-sm" onClick={() => { navigate(`/calculator/${c.slug}`); setOpen(false); setQuery(''); }}>
                  {c.title}
                  <span className="text-muted-foreground ml-2 text-xs">{c.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground hidden md:inline">Blog</Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
