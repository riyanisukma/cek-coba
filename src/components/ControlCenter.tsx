import React from 'react';
import { 
  Wifi, Bluetooth, Plane, Radio, Sun, Volume2, 
  Flashlight, Calculator, Camera, Moon, Play, Pause, 
  RotateCw, Copy, ChevronUp
} from 'lucide-react';

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  wifi: boolean;
  setWifi: (v: boolean) => void;
  bluetooth: boolean;
  setBluetooth: (v: boolean) => void;
  airplane: boolean;
  setAirplane: (v: boolean) => void;
  cellular: boolean;
  setCellular: (v: boolean) => void;
  flashlight: boolean;
  setFlashlight: (v: boolean) => void;
  brightness: number;
  setBrightness: (v: number) => void;
  volume: number;
  setVolume: (v: number) => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onOpenApp: (appId: string) => void;
}

export const ControlCenter: React.FC<ControlCenterProps> = ({
  isOpen,
  onClose,
  wifi,
  setWifi,
  bluetooth,
  setBluetooth,
  airplane,
  setAirplane,
  cellular,
  setCellular,
  flashlight,
  setFlashlight,
  brightness,
  setBrightness,
  volume,
  setVolume,
  isPlayingMusic,
  onToggleMusic,
  onOpenApp,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="absolute inset-0 z-50 bg-black/60 backdrop-blur-2xl p-5 pt-12 flex flex-col justify-between text-white animate-in fade-in duration-200 select-none overflow-y-auto no-scrollbar"
    >
      {/* Control tiles grid */}
      <div className="space-y-3.5 max-w-[360px] mx-auto w-full" onClick={(e) => e.stopPropagation()}>
        {/* Top 2 columns: Connectivity 2x2 & Media Player */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Connectivity Group */}
          <div className="bg-neutral-800/80 rounded-[28px] p-3 grid grid-cols-2 gap-2 border border-white/10 shadow-lg">
            {/* Airplane */}
            <button
              onClick={() => setAirplane(!airplane)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                airplane ? 'bg-amber-500 text-white' : 'bg-neutral-700/80 text-white hover:bg-neutral-600'
              }`}
            >
              <Plane className="w-5 h-5" />
            </button>

            {/* Cellular */}
            <button
              onClick={() => setCellular(!cellular)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                cellular && !airplane ? 'bg-emerald-500 text-white' : 'bg-neutral-700/80 text-neutral-400'
              }`}
            >
              <Radio className="w-5 h-5" />
            </button>

            {/* Wi-Fi */}
            <button
              onClick={() => setWifi(!wifi)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                wifi && !airplane ? 'bg-blue-500 text-white' : 'bg-neutral-700/80 text-neutral-400'
              }`}
            >
              <Wifi className="w-5 h-5" />
            </button>

            {/* Bluetooth */}
            <button
              onClick={() => setBluetooth(!bluetooth)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                bluetooth ? 'bg-blue-500 text-white' : 'bg-neutral-700/80 text-neutral-400'
              }`}
            >
              <Bluetooth className="w-5 h-5" />
            </button>
          </div>

          {/* Now Playing Widget */}
          <div className="bg-neutral-800/80 rounded-[28px] p-3.5 flex flex-col justify-between border border-white/10 shadow-lg">
            <div className="flex items-center gap-2">
              <img
                src="/src/assets/images/ios_album_cover_1793170868249.jpg"
                alt="album"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div className="overflow-hidden">
                <span className="text-xs font-semibold block truncate">Echoes of Neon</span>
                <span className="text-[10px] text-neutral-400 block truncate">Luna Eclipse</span>
              </div>
            </div>

            <div className="flex items-center justify-center pt-2">
              <button
                onClick={onToggleMusic}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center active:scale-95 transition-all"
              >
                {isPlayingMusic ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Middle row: Screen Lock, Focus, Brightness, Volume */}
        <div className="grid grid-cols-4 gap-3.5 h-36">
          {/* 2 vertical buttons left column */}
          <div className="flex flex-col gap-3.5">
            <button className="h-[66px] bg-neutral-800/80 rounded-[22px] flex flex-col items-center justify-center border border-white/10 active:scale-95 transition-all text-neutral-300">
              <RotateCw className="w-5 h-5" />
            </button>
            <button className="h-[66px] bg-neutral-800/80 rounded-[22px] flex flex-col items-center justify-center border border-white/10 active:scale-95 transition-all text-neutral-300">
              <Copy className="w-5 h-5" />
            </button>
          </div>

          {/* Focus button */}
          <button className="bg-neutral-800/80 rounded-[28px] p-3 flex flex-col justify-between items-center border border-white/10 active:scale-95 transition-all text-neutral-200">
            <Moon className="w-6 h-6 text-purple-400 fill-purple-400/20" />
            <span className="text-[11px] font-medium text-center">Focus</span>
          </button>

          {/* Brightness Slider */}
          <div className="relative bg-neutral-800/80 rounded-[28px] border border-white/10 overflow-hidden flex flex-col justify-end p-2 items-center group cursor-pointer shadow-lg">
            <div
              className="absolute inset-x-0 bottom-0 bg-white transition-all pointer-events-none"
              style={{ height: `${brightness}%` }}
            />
            <Sun
              className={`w-6 h-6 z-10 transition-colors ${
                brightness > 35 ? 'text-neutral-900' : 'text-white'
              }`}
            />
            <input
              type="range"
              min="10"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          </div>

          {/* Volume Slider */}
          <div className="relative bg-neutral-800/80 rounded-[28px] border border-white/10 overflow-hidden flex flex-col justify-end p-2 items-center group cursor-pointer shadow-lg">
            <div
              className="absolute inset-x-0 bottom-0 bg-white transition-all pointer-events-none"
              style={{ height: `${volume}%` }}
            />
            <Volume2
              className={`w-6 h-6 z-10 transition-colors ${
                volume > 35 ? 'text-neutral-900' : 'text-white'
              }`}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          </div>
        </div>

        {/* Quick Utilities Row: Flashlight, Timer, Calculator, Camera */}
        <div className="grid grid-cols-4 gap-3.5">
          {/* Flashlight */}
          <button
            onClick={() => setFlashlight(!flashlight)}
            className={`h-16 rounded-[22px] flex items-center justify-center border border-white/10 active:scale-95 transition-all shadow-md ${
              flashlight ? 'bg-white text-neutral-900' : 'bg-neutral-800/80 text-white'
            }`}
          >
            <Flashlight className="w-6 h-6" />
          </button>

          {/* Calculator */}
          <button
            onClick={() => {
              onClose();
              onOpenApp('calculator');
            }}
            className="h-16 bg-neutral-800/80 rounded-[22px] flex items-center justify-center border border-white/10 active:scale-95 transition-all text-white hover:bg-neutral-700 shadow-md"
          >
            <Calculator className="w-6 h-6" />
          </button>

          {/* Camera */}
          <button
            onClick={() => {
              onClose();
              onOpenApp('camera');
            }}
            className="h-16 bg-neutral-800/80 rounded-[22px] flex items-center justify-center border border-white/10 active:scale-95 transition-all text-white hover:bg-neutral-700 shadow-md"
          >
            <Camera className="w-6 h-6" />
          </button>

          {/* Music App */}
          <button
            onClick={() => {
              onClose();
              onOpenApp('music');
            }}
            className="h-16 bg-neutral-800/80 rounded-[22px] flex items-center justify-center border border-white/10 active:scale-95 transition-all text-white hover:bg-neutral-700 shadow-md"
          >
            <Sun className="w-6 h-6 text-pink-400" />
          </button>
        </div>
      </div>

      {/* Close Indicator */}
      <div className="flex flex-col items-center justify-center pb-2 cursor-pointer opacity-75 hover:opacity-100" onClick={onClose}>
        <ChevronUp className="w-5 h-5 text-neutral-400 animate-bounce" />
        <span className="text-[11px] text-neutral-400">Swipe up to dismiss</span>
      </div>
    </div>
  );
};
