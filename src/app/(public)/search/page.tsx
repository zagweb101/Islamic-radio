'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { SEARCH_CONFIG } from '@/lib/constants';

const TRENDING_SEARCHES = [
  'القرآن الكريم',
  'الحرم المكي',
  'أذكار',
  'أناشيد',
  'محاضرات',
  'تلاوات',
];

const HISTORY_KEY = 'sakina-search-history';

function getSearchHistory(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveSearchHistory(history: string[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10)));
  } catch {
    // تجاهل أخطاء التخزين
  }
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Array<{ uuid: string; name: string; country: string; codec?: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // تحميل السجل من التخزين المحلي
  useEffect(() => {
    setSearchHistory(getSearchHistory());
  }, []);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery || searchQuery.length < SEARCH_CONFIG.minQueryLength) {
      setResults([]);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setIsSearching(true);
    try {
      const response = await fetch(
        `/api/radio/search?q=${encodeURIComponent(searchQuery)}&limit=20`,
        { signal: abortRef.current.signal }
      );
      const data = await response.json();
      if (data.success) {
        setResults(data.data || []);
        // حفظ في السجل
        setSearchHistory((prev) => {
          const filtered = prev.filter((t) => t !== searchQuery);
          const updated = [searchQuery, ...filtered].slice(0, 10);
          saveSearchHistory(updated);
          return updated;
        });
      }
    } catch {
      // تم إلغاء الطلب أو فشل
    } finally {
      setIsSearching(false);
    }
  }, []);

  const onInputChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => handleSearch(value), SEARCH_CONFIG.debounceMs);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="ابحث عن محطة أو تصنيف…"
              className="w-full h-12 pr-10 pl-10 rounded-xl bg-sakina-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-sakina-emerald/50 focus:ring-1 focus:ring-sakina-emerald/30"
              autoFocus
              dir="rtl"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); setResults([]); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {!query && (
          <>
            {/* سجل البحث */}
            {searchHistory.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    سجل البحث
                  </h2>
                  <button
                    onClick={clearHistory}
                    className="text-xs text-muted-foreground hover:text-foreground"
                  >
                    مسح
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((term) => (
                    <button
                      key={term}
                      onClick={() => { setQuery(term); handleSearch(term); }}
                      className="px-3 py-1.5 rounded-full bg-sakina-surface border border-border text-sm text-foreground hover:border-sakina-emerald/30 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* كلمات شائعة */}
            <section>
              <h2 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                كلمات شائعة
              </h2>
              <div className="flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => { setQuery(term); handleSearch(term); }}
                    className="px-3 py-1.5 rounded-full bg-sakina-elevated border border-sakina-emerald/20 text-sm text-sakina-emerald-glow hover:bg-sakina-emerald/10 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {/* نتائج البحث */}
        {query && (
          <section>
            {isSearching ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-sakina-emerald border-t-transparent rounded-full animate-spin" />
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground mb-4">
                  {results.length} نتيجة
                </p>
                {results.map((station) => (
                  <a
                    key={station.uuid}
                    href={`/station/${station.uuid}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sakina-elevated flex items-center justify-center flex-shrink-0">
                      <Search className="w-5 h-5 text-sakina-emerald-glow" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{station.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {station.country}
                        {station.codec && ` · ${station.codec}`}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  لم نعثر على محطة مطابقة، جرّب اسمًا أو تصنيفًا آخر
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
