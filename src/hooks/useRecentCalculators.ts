import { useLocalStorage } from './useLocalStorage';

const MAX_RECENT = 8;

export function useRecentCalculators() {
  const [recent, setRecent] = useLocalStorage<string[]>('recent-calculators', []);

  const addRecent = (slug: string) => {
    setRecent(prev => {
      const filtered = prev.filter(s => s !== slug);
      return [slug, ...filtered].slice(0, MAX_RECENT);
    });
  };

  return { recent, addRecent };
}
