import {useState, useRef, useEffect} from 'react';

export function SearchIcon() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center text-graphite transition-colors hover:text-ink"
        aria-label="Search"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-modal flex items-start justify-center bg-ink/50 pt-[10vh] backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-cotton p-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="shrink-0 text-graphite"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for furniture, materials, designers..."
                className="flex-1 bg-transparent text-lg text-ink placeholder-graphite focus:outline-none"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-graphite hover:text-ink"
              >
                ESC
              </button>
            </div>
            {query.length > 2 && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm text-graphite">
                  Press Enter to search for &ldquo;{query}&rdquo;
                </p>
              </div>
            )}
            {query.length <= 2 && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-graphite">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Sofas', 'Dining Tables', 'Walnut', 'Mid-Century', 'Lighting'].map(
                    (term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setQuery(term);
                        }}
                        className="border border-border px-3 py-1.5 text-sm text-graphite transition-colors hover:border-brass hover:text-brass"
                      >
                        {term}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
