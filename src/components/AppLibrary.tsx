import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { AppItem } from '../types/ios';
import { AppIcon } from './AppIcon';

interface AppLibraryProps {
  apps: AppItem[];
  onOpenApp: (appId: string) => void;
}

export const AppLibrary: React.FC<AppLibraryProps> = ({ apps, onOpenApp }) => {
  const [search, setSearch] = useState('');

  const categories = [
    { name: 'Utilities', ids: ['camera', 'calculator', 'clock', 'settings'] },
    { name: 'Social', ids: ['messages', 'phone', 'mail'] },
    { name: 'Entertainment', ids: ['music', 'photos', 'podcasts', 'appstore'] },
    { name: 'Productivity', ids: ['notes', 'reminders', 'files', 'calendar'] },
    { name: 'Information & Finance', ids: ['weather', 'maps', 'stocks', 'wallet'] },
  ];

  const filteredApps = search.trim()
    ? apps.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()))
    : null;

  return (
    <div className="w-full h-full flex flex-col pt-2 pb-6 px-4 select-none overflow-y-auto no-scrollbar">
      {/* Search Bar */}
      <div className="bg-neutral-800/60 backdrop-blur-md rounded-2xl px-3.5 py-2.5 flex items-center gap-2 mb-4 border border-white/10">
        <Search className="w-4 h-4 text-neutral-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="App Library"
          className="bg-transparent border-none text-xs text-white outline-none w-full placeholder:text-neutral-500"
        />
      </div>

      {filteredApps ? (
        /* Flat filtered list */
        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
          {filteredApps.map((app) => (
            <div key={app.id} className="flex flex-col items-center">
              <AppIcon app={app} onOpenApp={onOpenApp} />
            </div>
          ))}
        </div>
      ) : (
        /* 2x2 folder collections */
        <div className="grid grid-cols-2 gap-3.5 pb-16">
          {categories.map((cat) => {
            const catApps = apps.filter((a) => cat.ids.includes(a.id));
            return (
              <div
                key={cat.name}
                className="bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-[28px] p-3 flex flex-col justify-between shadow-lg"
              >
                <div className="grid grid-cols-2 gap-2">
                  {catApps.slice(0, 4).map((app) => (
                    <div key={app.id} className="flex justify-center">
                      <AppIcon app={app} size="mini" onOpenApp={onOpenApp} />
                    </div>
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-neutral-300 mt-2 text-center truncate">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
