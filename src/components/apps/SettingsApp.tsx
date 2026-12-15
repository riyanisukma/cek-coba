import React, { useState } from 'react';
import { 
  Wifi, Bluetooth, Plane, Radio, Battery, 
  Smartphone, Image as ImageIcon, ChevronRight, Moon, 
  ShieldCheck, Info, ChevronLeft 
} from 'lucide-react';
import { WALLPAPERS } from '../../data/iosData';
import { WallpaperOption } from '../../types/ios';

interface SettingsAppProps {
  wifi: boolean;
  setWifi: (v: boolean) => void;
  bluetooth: boolean;
  setBluetooth: (v: boolean) => void;
  airplane: boolean;
  setAirplane: (v: boolean) => void;
  cellular: boolean;
  setCellular: (v: boolean) => void;
  currentWallpaper: WallpaperOption;
  onSelectWallpaper: (wp: WallpaperOption) => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  wifi,
  setWifi,
  bluetooth,
  setBluetooth,
  airplane,
  setAirplane,
  cellular,
  setCellular,
  currentWallpaper,
  onSelectWallpaper,
}) => {
  const [subView, setSubView] = useState<'main' | 'wallpaper' | 'about'>('main');

  return (
    <div className="absolute inset-0 z-40 bg-neutral-950 text-white flex flex-col pt-14 pb-12 select-none overflow-y-auto no-scrollbar">
      {/* Sub-view: Wallpaper Picker */}
      {subView === 'wallpaper' ? (
        <div className="px-4">
          <div className="flex items-center gap-2 pb-4 border-b border-neutral-800">
            <button
              onClick={() => setSubView('main')}
              className="flex items-center text-blue-400 text-sm font-medium"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Settings</span>
            </button>
            <h2 className="text-base font-bold ml-auto mr-auto pr-6">Wallpaper</h2>
          </div>

          <div className="pt-4 space-y-4">
            <p className="text-xs text-neutral-400">Choose a new wallpaper for your home and lock screen.</p>
            <div className="grid grid-cols-2 gap-3">
              {WALLPAPERS.map((wp) => (
                <div
                  key={wp.id}
                  onClick={() => onSelectWallpaper(wp)}
                  className={`aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer relative border-2 transition-all ${
                    currentWallpaper.id === wp.id ? 'border-blue-500 scale-102 shadow-lg shadow-blue-500/30' : 'border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {wp.type === 'image' && wp.url ? (
                    <img
                      src={wp.url}
                      alt={wp.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full" style={{ background: wp.gradient }} />
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-black/60 backdrop-blur-xs text-[11px] font-medium text-white truncate text-center">
                    {wp.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : subView === 'about' ? (
        /* Sub-view: About */
        <div className="px-4">
          <div className="flex items-center gap-2 pb-4 border-b border-neutral-800">
            <button
              onClick={() => setSubView('main')}
              className="flex items-center text-blue-400 text-sm font-medium"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Settings</span>
            </button>
            <h2 className="text-base font-bold ml-auto mr-auto pr-6">About</h2>
          </div>

          <div className="pt-4 space-y-3">
            <div className="bg-neutral-900 rounded-2xl divide-y divide-neutral-800 border border-neutral-800 text-sm">
              <div className="p-3.5 flex justify-between">
                <span className="text-neutral-400">Model Name</span>
                <span className="text-white font-medium">iPhone 16 Pro</span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-neutral-400">Software Version</span>
                <span className="text-white font-medium">18.2</span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-neutral-400">Capacity</span>
                <span className="text-white font-medium">512 GB</span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-neutral-400">Battery Health</span>
                <span className="text-emerald-400 font-medium">99% (Normal)</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Main Settings View */
        <div className="px-4 space-y-5">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

          {/* Apple ID Profile Row */}
          <div className="bg-neutral-900 rounded-2xl p-3.5 flex items-center gap-3.5 border border-neutral-800 shadow-sm cursor-pointer hover:bg-neutral-850">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
              RS
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold">Riyani Sukma</h3>
              <p className="text-[11px] text-neutral-400">Apple Account, iCloud+ & Media</p>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500" />
          </div>

          {/* Connectivity Group */}
          <div className="bg-neutral-900 rounded-2xl divide-y divide-neutral-800 border border-neutral-800 overflow-hidden shadow-sm">
            {/* Airplane Mode */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center text-white">
                  <Plane className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Airplane Mode</span>
              </div>
              <input
                type="checkbox"
                checked={airplane}
                onChange={(e) => setAirplane(e.target.checked)}
                className="w-10 h-6 accent-emerald-500 rounded-full cursor-pointer"
              />
            </div>

            {/* Wi-Fi */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center text-white">
                  <Wifi className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Wi-Fi</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">{wifi && !airplane ? 'Home-5G' : 'Off'}</span>
                <input
                  type="checkbox"
                  checked={wifi && !airplane}
                  onChange={(e) => setWifi(e.target.checked)}
                  className="w-10 h-6 accent-emerald-500 rounded-full cursor-pointer"
                />
              </div>
            </div>

            {/* Bluetooth */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center text-white">
                  <Bluetooth className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Bluetooth</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">{bluetooth ? 'On' : 'Off'}</span>
                <input
                  type="checkbox"
                  checked={bluetooth}
                  onChange={(e) => setBluetooth(e.target.checked)}
                  className="w-10 h-6 accent-emerald-500 rounded-full cursor-pointer"
                />
              </div>
            </div>

            {/* Cellular */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                  <Radio className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Cellular</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">{cellular && !airplane ? '5G Auto' : 'Off'}</span>
                <input
                  type="checkbox"
                  checked={cellular && !airplane}
                  onChange={(e) => setCellular(e.target.checked)}
                  className="w-10 h-6 accent-emerald-500 rounded-full cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Customization Group: Wallpaper & About */}
          <div className="bg-neutral-900 rounded-2xl divide-y divide-neutral-800 border border-neutral-800 overflow-hidden shadow-sm">
            <div
              onClick={() => setSubView('wallpaper')}
              className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-neutral-850"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center text-white">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Wallpaper</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span>{currentWallpaper.name}</span>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </div>
            </div>

            <div
              onClick={() => setSubView('about')}
              className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-neutral-850"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-neutral-600 flex items-center justify-center text-white">
                  <Info className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">General / About</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span>iPhone 16 Pro</span>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
