import React, { useState, useMemo } from 'react';
import { Search, X, Calculator } from 'lucide-react';
import { AppItem } from '../types/ios';
import { AppIcon } from './AppIcon';

interface SpotlightSearchProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppItem[];
  onOpenApp: (appId: string) => void;
}

export const SpotlightSearch: React.FC<SpotlightSearchProps> = ({
  isOpen,
  onClose,
  apps,
  onOpenApp,
}) => {
  const [query, setQuery] = useState('');

  // Math evaluation helper safely
  const mathResult = useMemo(() => {
    if (!query.trim()) return null;
    const cleanExpr = query.replace(/[^0-9+\-*/().]/g, '');
    if (!cleanExpr || cleanExpr.length < 2) return null;
    // Check if it looks like math
    if (!/[+\-*/]/.test(cleanExpr)) return null;
    try {
      // safe simple evaluation of basic math
      const sanitized = Function(`'use strict'; return (${cleanExpr})`)();
      if (typeof sanitized === 'number' && !isNaN(sanitized) && isFinite(sanitized)) {
        return sanitized;
      }
    } catch {
      return null;
    }
    return null;
  }, [query]);

  const filteredApps = useMemo(() => {
    if (!query.trim()) return apps.slice(0, 8);
    const q = query.toLowerCase();
    return apps.filter(
      (a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  }, [query, apps]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="absolute inset-0 z-50 bg-black/60 backdrop-blur-2xl p-5 pt-14 flex flex-col text-white animate-in fade-in duration-200 select-none overflow-y-auto no-scrollbar"
    >
      <div className="max-w-[360px] mx-auto w-full space-y-4" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 bg-neutral-800/90 border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-lg">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, web, math..."
            autoFocus
            className="bg-transparent border-none text-white text-sm outline-none placeholder:text-neutral-500 w-full"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="w-5 h-5 rounded-full bg-neutral-700 text-neutral-300 flex items-center justify-center text-xs"
            >
              <X className="w-3 h-3" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              Cancel
            </button>
          )}
        </div>

        {/* Math Calculation Quick Answer */}
        {mathResult !== null && (
          <div
            onClick={() => {
              onClose();
              onOpenApp('calculator');
            }}
            className="bg-neutral-800/80 hover:bg-neutral-700/80 border border-amber-500/30 rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-all shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-black">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 font-medium">Calculator</span>
                <h4 className="text-sm font-medium text-neutral-300">{query}</h4>
              </div>
            </div>
            <span className="text-xl font-semibold text-amber-400 tabular-nums">{mathResult}</span>
          </div>
        )}

        {/* Results Group */}
        <div className="bg-neutral-800/60 border border-white/5 rounded-3xl p-4 shadow-xl">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-3">
            {query.trim() ? 'Top Hits' : 'Siri Suggestions'}
          </span>

          <div className="grid grid-cols-4 gap-y-4 gap-x-2">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                onClick={() => {
                  onClose();
                  onOpenApp(app.id);
                }}
                className="flex flex-col items-center"
              >
                <AppIcon app={app} size="normal" onOpenApp={onOpenApp} />
              </div>
            ))}
          </div>

          {filteredApps.length === 0 && !mathResult && (
            <div className="py-8 text-center text-neutral-400 text-xs">
              No results found for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
