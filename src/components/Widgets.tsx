import React, { useState, useEffect } from 'react';
import { CloudRain, CloudLightning, Heart, BatteryCharging } from 'lucide-react';

interface WidgetProps {
  onOpenApp?: (appId: string) => void;
}

export const WeatherWidget: React.FC<WidgetProps> = ({ onOpenApp }) => {
  return (
    <div
      onClick={() => onOpenApp?.('weather')}
      className="col-span-2 h-36 bg-gradient-to-br from-slate-800 via-slate-700 to-indigo-950 rounded-[24px] p-3.5 text-white flex flex-col justify-between shadow-lg shadow-black/20 cursor-pointer select-none transition-transform active:scale-[0.98] relative overflow-hidden"
    >
      {/* Background storm glow & rain streaks */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-400/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-linear-gradient(105deg,transparent,transparent_12px,rgba(186,230,253,0.35)_12px,rgba(186,230,253,0.35)_13px)]" />

      {/* Top row */}
      <div className="flex justify-between items-start z-10">
        <div>
          <h4 className="text-sm font-semibold tracking-tight">Cupertino</h4>
          <span className="text-3xl font-light tracking-tight tabular-nums">23°</span>
        </div>
        <div className="text-right">
          <CloudRain className="w-7 h-7 text-sky-300 fill-sky-300/20 ml-auto animate-pulse" />
          <span className="text-[11px] font-medium opacity-90 block mt-1">Heavy Rain</span>
        </div>
      </div>

      {/* Hourly forecast strip */}
      <div className="grid grid-cols-4 gap-1 pt-1 border-t border-white/20 z-10 text-center">
        <div>
          <span className="text-[10px] opacity-80 block">Now</span>
          <CloudRain className="w-3.5 h-3.5 text-sky-300 mx-auto my-0.5" />
          <span className="text-xs font-semibold tabular-nums">23°</span>
        </div>
        <div>
          <span className="text-[10px] opacity-80 block">2 PM</span>
          <CloudRain className="w-3.5 h-3.5 text-sky-300 mx-auto my-0.5" />
          <span className="text-xs font-semibold tabular-nums">24°</span>
        </div>
        <div>
          <span className="text-[10px] opacity-80 block">4 PM</span>
          <CloudLightning className="w-3.5 h-3.5 text-blue-200 mx-auto my-0.5" />
          <span className="text-xs font-semibold tabular-nums">23°</span>
        </div>
        <div>
          <span className="text-[10px] opacity-80 block">6 PM</span>
          <CloudRain className="w-3.5 h-3.5 text-sky-300 mx-auto my-0.5" />
          <span className="text-xs font-semibold tabular-nums">22°</span>
        </div>
      </div>
    </div>
  );
};

export const CalendarWidget: React.FC<WidgetProps> = ({ onOpenApp }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

  return (
    <div
      onClick={() => onOpenApp?.('calendar')}
      className="col-span-2 h-36 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-3.5 text-white flex flex-col justify-between shadow-lg shadow-black/20 cursor-pointer select-none transition-transform active:scale-[0.98]"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider block">
            {dayNames[time.getDay()]}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold leading-tight tabular-nums">{time.getDate()}</span>
            <span className="text-xs text-neutral-400 font-medium">{monthNames[time.getMonth()]}</span>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full bg-red-500 mt-1" />
      </div>

      <div className="bg-white/5 rounded-xl p-2.5 border border-white/5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
          <span className="truncate">Design Review & Architecture</span>
        </div>
        <div className="text-[11px] text-neutral-400 pl-3 mt-0.5">
          2:30 PM – 3:45 PM · Infinite Loop
        </div>
      </div>
    </div>
  );
};

export const FitnessWidget: React.FC<WidgetProps> = ({ onOpenApp }) => {
  return (
    <div
      onClick={() => onOpenApp?.('health')}
      className="col-span-2 h-36 bg-black/85 backdrop-blur-xl border border-white/10 rounded-[24px] p-3.5 text-white flex items-center justify-between shadow-lg shadow-black/20 cursor-pointer select-none transition-transform active:scale-[0.98]"
    >
      <div className="flex flex-col justify-between h-full py-0.5">
        <span className="text-xs font-semibold text-neutral-300">Activity</span>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-neutral-400 text-[11px]">Move</span>
            <span className="font-semibold tabular-nums ml-auto text-rose-400">520/600</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-lime-400" />
            <span className="text-neutral-400 text-[11px]">Exercise</span>
            <span className="font-semibold tabular-nums ml-auto text-lime-400">32/30m</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-neutral-400 text-[11px]">Stand</span>
            <span className="font-semibold tabular-nums ml-auto text-cyan-400">10/12h</span>
          </div>
        </div>
      </div>

      {/* Activity Rings Graphic */}
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          {/* Move Ring (Outer) */}
          <circle cx="50" cy="50" r="40" stroke="#4c0519" strokeWidth="9" fill="none" />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#f43f5e"
            strokeWidth="9"
            strokeDasharray="251.2"
            strokeDashoffset="35"
            strokeLinecap="round"
            fill="none"
          />

          {/* Exercise Ring (Middle) */}
          <circle cx="50" cy="50" r="28" stroke="#14532d" strokeWidth="9" fill="none" />
          <circle
            cx="50"
            cy="50"
            r="28"
            stroke="#84cc16"
            strokeWidth="9"
            strokeDasharray="175.9"
            strokeDashoffset="10"
            strokeLinecap="round"
            fill="none"
          />

          {/* Stand Ring (Inner) */}
          <circle cx="50" cy="50" r="16" stroke="#083344" strokeWidth="9" fill="none" />
          <circle
            cx="50"
            cy="50"
            r="16"
            stroke="#06b6d4"
            strokeWidth="9"
            strokeDasharray="100.5"
            strokeDashoffset="20"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

export const BatteryWidget: React.FC = () => {
  return (
    <div className="col-span-2 h-36 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-3.5 text-white flex flex-col justify-between shadow-lg shadow-black/20 select-none">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-neutral-300">Batteries</span>
        <BatteryCharging className="w-4 h-4 text-emerald-400" />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {/* iPhone */}
        <div className="flex flex-col items-center">
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 transform -rotate-90">
              <circle cx="22" cy="22" r="18" stroke="#262626" strokeWidth="3.5" fill="none" />
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeDasharray="113.1"
                strokeDashoffset="7"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="absolute text-[11px] font-semibold tabular-nums">94%</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 truncate">iPhone</span>
        </div>

        {/* AirPods */}
        <div className="flex flex-col items-center">
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 transform -rotate-90">
              <circle cx="22" cy="22" r="18" stroke="#262626" strokeWidth="3.5" fill="none" />
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeDasharray="113.1"
                strokeDashoffset="0"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="absolute text-[11px] font-semibold tabular-nums">100%</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 truncate">AirPods</span>
        </div>

        {/* Apple Watch */}
        <div className="flex flex-col items-center">
          <div className="relative w-11 h-11 flex items-center justify-center">
            <svg className="w-11 h-11 transform -rotate-90">
              <circle cx="22" cy="22" r="18" stroke="#262626" strokeWidth="3.5" fill="none" />
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeDasharray="113.1"
                strokeDashoffset="20"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <span className="absolute text-[11px] font-semibold tabular-nums">82%</span>
          </div>
          <span className="text-[10px] text-neutral-400 mt-1 truncate">Watch</span>
        </div>
      </div>
    </div>
  );
};
