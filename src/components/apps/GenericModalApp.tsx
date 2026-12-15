import React, { useState } from 'react';
import { 
  Heart, Compass, TrendingUp, ShoppingBag, CheckSquare, 
  MapPin, Plus, Check, ArrowRight, Share2, Search, ExternalLink 
} from 'lucide-react';

interface GenericModalAppProps {
  appId: string;
  onClose: () => void;
}

export const GenericModalApp: React.FC<GenericModalAppProps> = ({ appId, onClose }) => {
  // Safari state
  const [safariUrl, setSafariUrl] = useState('apple.com');

  // Reminders state
  const [reminders, setReminders] = useState([
    { id: 1, text: 'Review iOS homescreen architecture', done: true },
    { id: 2, text: 'Design review with engineering team at 2:30 PM', done: false },
    { id: 3, text: 'Pick up espresso beans from local roaster', done: false },
  ]);
  const [newReminder, setNewReminder] = useState('');

  const toggleReminder = (id: number) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r))
    );
  };

  const addReminder = () => {
    if (!newReminder.trim()) return;
    setReminders([...reminders, { id: Date.now(), text: newReminder.trim(), done: false }]);
    setNewReminder('');
  };

  // Render respective app
  if (appId === 'safari') {
    return (
      <div className="absolute inset-0 z-40 bg-neutral-900 text-white flex flex-col justify-between pt-14 pb-8 select-none">
        {/* URL Bar */}
        <div className="px-4 pb-2 border-b border-neutral-800">
          <div className="bg-neutral-800 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs text-neutral-300">
            <span className="text-[10px] text-neutral-500">🔒</span>
            <input
              type="text"
              value={safariUrl}
              onChange={(e) => setSafariUrl(e.target.value)}
              className="bg-transparent text-center border-none outline-none font-medium text-white flex-1"
            />
            <span className="text-xs text-neutral-500">↻</span>
          </div>
        </div>

        {/* Browser Feed */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-6 shadow-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Featured Story</span>
            <h3 className="text-xl font-bold mt-1 leading-snug">The Architecture of Next-Gen Mobile Web</h3>
            <p className="text-xs text-blue-100/90 mt-2">Fluid animations, gesture-driven interfaces, and edge computing.</p>
          </div>

          <div className="bg-neutral-850 rounded-2xl p-4 border border-neutral-800">
            <h4 className="text-sm font-semibold mb-2">Favorites & Bookmarks</h4>
            <div className="grid grid-cols-4 gap-3 text-center text-[10px] text-neutral-400">
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-white font-bold"></div>
                <span>Apple</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-red-500 font-bold">YT</div>
                <span>YouTube</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-emerald-400 font-bold">GH</div>
                <span>GitHub</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-sky-400 font-bold">X</div>
                <span>Twitter</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (appId === 'health') {
    return (
      <div className="absolute inset-0 z-40 bg-neutral-950 text-white flex flex-col pt-14 pb-10 px-5 select-none overflow-y-auto no-scrollbar">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Summary</h1>

        {/* Activity Card */}
        <div className="bg-neutral-900 rounded-3xl p-5 border border-neutral-800 mb-4 shadow-lg">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Activity</span>
              <h4 className="text-xl font-bold text-white mt-0.5">520 / 600 kcal</h4>
            </div>
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-rose-400 font-medium">Move</span>
              <span className="tabular-nums font-semibold">520 / 600 CAL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-lime-400 font-medium">Exercise</span>
              <span className="tabular-nums font-semibold">32 / 30 MIN</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-400 font-medium">Stand</span>
              <span className="tabular-nums font-semibold">10 / 12 HRS</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
            <span className="text-xs text-neutral-400">Steps</span>
            <span className="text-2xl font-bold block mt-1 tabular-nums">8,421</span>
            <span className="text-[10px] text-emerald-400 mt-1 block">Goal 10,000</span>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
            <span className="text-xs text-neutral-400">Heart Rate</span>
            <span className="text-2xl font-bold block mt-1 tabular-nums text-rose-400">68 BPM</span>
            <span className="text-[10px] text-neutral-400 mt-1 block">Resting</span>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
            <span className="text-xs text-neutral-400">Sleep</span>
            <span className="text-2xl font-bold block mt-1 tabular-nums text-indigo-400">7h 42m</span>
            <span className="text-[10px] text-neutral-400 mt-1 block">Good Quality</span>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
            <span className="text-xs text-neutral-400">Walking Dist.</span>
            <span className="text-2xl font-bold block mt-1 tabular-nums">3.8 mi</span>
            <span className="text-[10px] text-neutral-400 mt-1 block">Today</span>
          </div>
        </div>
      </div>
    );
  }

  if (appId === 'maps') {
    return (
      <div className="absolute inset-0 z-40 bg-neutral-900 text-white flex flex-col pt-14 pb-10 select-none overflow-hidden">
        {/* Search header */}
        <div className="px-4 pb-2 z-10">
          <div className="bg-neutral-800/90 backdrop-blur-md rounded-2xl px-3.5 py-2 flex items-center gap-2 border border-neutral-700">
            <Search className="w-4 h-4 text-neutral-400" />
            <input
              type="text"
              defaultValue="Cupertino, CA"
              className="bg-transparent border-none text-xs text-white outline-none w-full"
            />
          </div>
        </div>

        {/* Map Canvas Graphic */}
        <div className="flex-1 relative bg-[#1e2330] overflow-hidden flex items-center justify-center">
          {/* Simulated roads and landscape */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute w-[180%] h-4 bg-neutral-700/60 rotate-25 -top-10" />
          <div className="absolute w-[180%] h-6 bg-blue-500/30 -rotate-15 top-1/2" />
          <div className="absolute w-4 h-[180%] bg-neutral-700/60 rotate-45 left-1/3" />

          {/* Location Pin */}
          <div className="relative z-10 flex flex-col items-center animate-bounce">
            <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/40">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold bg-black/80 px-2 py-0.5 rounded-full mt-1 border border-white/20">
              Apple Park
            </span>
          </div>
        </div>

        {/* Route Drawer */}
        <div className="p-4 bg-neutral-900 border-t border-neutral-800">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-sm font-bold">1 Infinite Loop, Cupertino</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Fastest route · 14 mins (6.2 mi)</p>
            </div>
            <button className="px-4 py-2 bg-emerald-500 text-black font-bold text-xs rounded-full hover:bg-emerald-400 transition-colors">
              Directions
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (appId === 'reminders') {
    return (
      <div className="absolute inset-0 z-40 bg-neutral-950 text-white flex flex-col pt-14 pb-10 px-5 select-none overflow-y-auto no-scrollbar">
        <h1 className="text-3xl font-bold text-blue-500 mb-4">Reminders</h1>

        <div className="space-y-2 flex-1">
          {reminders.map((r) => (
            <div
              key={r.id}
              onClick={() => toggleReminder(r.id)}
              className="flex items-center gap-3 p-3 bg-neutral-900 rounded-2xl border border-neutral-800 cursor-pointer active:scale-[0.99] transition-all"
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  r.done ? 'bg-blue-500 border-blue-500' : 'border-neutral-500'
                }`}
              >
                {r.done && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
              </div>
              <span
                className={`text-sm ${
                  r.done ? 'line-through text-neutral-500' : 'text-neutral-200'
                }`}
              >
                {r.text}
              </span>
            </div>
          ))}
        </div>

        {/* Add reminder input */}
        <div className="flex items-center gap-2 pt-3">
          <input
            type="text"
            value={newReminder}
            onChange={(e) => setNewReminder(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addReminder()}
            placeholder="New Reminder..."
            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-full px-4 py-2 text-xs text-white outline-none"
          />
          <button
            onClick={addReminder}
            className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    );
  }

  if (appId === 'stocks') {
    return (
      <div className="absolute inset-0 z-40 bg-black text-white flex flex-col pt-14 pb-10 px-5 select-none overflow-y-auto no-scrollbar">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Stocks</h1>
        <div className="space-y-3 divide-y divide-neutral-900">
          {[
            { sym: 'AAPL', name: 'Apple Inc.', price: '232.40', change: '+2.45%' },
            { sym: 'GOOGL', name: 'Alphabet Inc.', price: '184.10', change: '+1.80%' },
            { sym: 'NVDA', name: 'NVIDIA Corp.', price: '142.80', change: '+3.92%' },
            { sym: 'TSLA', name: 'Tesla Inc.', price: '218.60', change: '-0.74%' },
          ].map((st) => (
            <div key={st.sym} className="pt-3 flex items-center justify-between">
              <div>
                <span className="text-base font-bold">{st.sym}</span>
                <span className="text-xs text-neutral-500 block">{st.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold tabular-nums block">${st.price}</span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-md inline-block mt-0.5 ${
                    st.change.startsWith('+') ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                  }`}
                >
                  {st.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Fallback for other apps (App Store, Wallet, Files, Podcasts, Shortcuts)
  return (
    <div className="absolute inset-0 z-40 bg-neutral-950 text-white flex flex-col justify-between pt-14 pb-12 px-6 select-none">
      <div className="text-center pt-8">
        <div className="w-16 h-16 rounded-3xl bg-neutral-800 mx-auto flex items-center justify-center text-2xl font-bold mb-3 shadow-lg">
          
        </div>
        <h2 className="text-2xl font-bold capitalize">{appId}</h2>
        <p className="text-xs text-neutral-400 mt-2 max-w-xs mx-auto">
          Fully integrated into the iOS 18 simulator environment. All services and iCloud syncing are active.
        </p>
      </div>

      <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 text-xs text-neutral-300 space-y-2">
        <div className="flex justify-between">
          <span className="text-neutral-500">Status</span>
          <span className="text-emerald-400 font-medium">Ready</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500">Version</span>
          <span>18.2</span>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 rounded-2xl text-xs font-semibold transition-colors"
      >
        Close to Homescreen
      </button>
    </div>
  );
};
