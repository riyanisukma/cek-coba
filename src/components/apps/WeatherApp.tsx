import React from 'react';
import { Sun, CloudRain, CloudLightning, CloudSun, Wind, Droplets, Eye } from 'lucide-react';

export const WeatherApp: React.FC = () => {
  const hourly = [
    { time: 'Now', temp: 23, icon: 'cloud-rain' },
    { time: '7 PM', temp: 23, icon: 'cloud-rain' },
    { time: '8 PM', temp: 24, icon: 'cloud-rain' },
    { time: '9 PM', temp: 24, icon: 'cloud-lightning' },
    { time: '10 PM', temp: 23, icon: 'cloud-lightning' },
    { time: '11 PM', temp: 23, icon: 'cloud-rain' },
  ];

  const tenDay = [
    { day: 'Today', min: 20, max: 27, icon: 'cloud-rain' },
    { day: 'Mon', min: 21, max: 27, icon: 'cloud-rain' },
    { day: 'Tue', min: 19, max: 25, icon: 'cloud-rain' },
  ];

  const renderIcon = (icon: string, sizeClass = 'w-5 h-5') => {
    if (icon === 'sun') return <Sun className={`${sizeClass} text-amber-300`} />;
    if (icon === 'cloud-sun') return <CloudSun className={`${sizeClass} text-amber-200`} />;
    if (icon === 'cloud-lightning') return <CloudLightning className={`${sizeClass} text-sky-200`} />;
    return <CloudRain className={`${sizeClass} text-sky-300`} />;
  };

  return (
    <div className="absolute inset-0 z-40 bg-gradient-to-b from-slate-800 via-slate-900 to-indigo-950 text-white overflow-y-auto no-scrollbar pt-14 pb-12 px-4 select-none">
      {/* City & Temperature Header */}
      <div className="text-center pt-4 pb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Cupertino</h2>
        <span className="text-7xl font-extralight tracking-tighter tabular-nums block mt-1">
          23°
        </span>
        <span className="text-sm font-medium opacity-90 block mt-1">Heavy Rain</span>
        <div className="flex items-center justify-center gap-3 text-xs font-medium opacity-80 mt-1">
          <span>H: 27°</span>
          <span>L: 20°</span>
        </div>
      </div>

      {/* Hourly Forecast Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 mb-4 shadow-lg">
        <span className="text-[11px] font-medium tracking-wide uppercase opacity-75 block mb-2">
          HEAVY RAIN EXPECTED THROUGH TONIGHT
        </span>
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-1">
          {hourly.map((h, i) => (
            <div key={i} className="flex flex-col items-center min-w-[42px] space-y-1">
              <span className="text-[11px] opacity-80">{h.time}</span>
              {renderIcon(h.icon, 'w-5 h-5')}
              <span className="text-xs font-semibold tabular-nums">{h.temp}°</span>
            </div>
          ))}
        </div>
      </div>

      {/* 10-Day Forecast Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 mb-4 shadow-lg space-y-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider opacity-75 block">
          10-Day Forecast
        </span>
        {tenDay.map((d, i) => (
          <div key={i} className="flex items-center justify-between text-xs py-1 border-t border-white/10">
            <span className="w-12 font-medium">{d.day}</span>
            {renderIcon(d.icon, 'w-4 h-4')}
            <div className="flex items-center gap-2 flex-1 max-w-[130px] ml-3">
              <span className="text-[11px] opacity-70 tabular-nums">{d.min}°</span>
              <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-sky-400 rounded-full" style={{ width: '58%' }} />
              </div>
              <span className="text-[11px] font-semibold tabular-nums">{d.max}°</span>
            </div>
          </div>
        ))}
      </div>

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] opacity-75 uppercase">
            <CloudRain className="w-3.5 h-3.5" />
            <span>Precipitation</span>
          </div>
          <span className="text-2xl font-light mt-1 block">1.4 in</span>
          <span className="text-[10px] opacity-80 mt-1 block">In last 24h.</span>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] opacity-75 uppercase">
            <Wind className="w-3.5 h-3.5" />
            <span>Wind</span>
          </div>
          <span className="text-2xl font-light mt-1 block">18 mph</span>
          <span className="text-[10px] opacity-80 mt-1 block">SW · Gusts to 29 mph</span>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] opacity-75 uppercase">
            <Droplets className="w-3.5 h-3.5" />
            <span>Humidity</span>
          </div>
          <span className="text-2xl font-light mt-1 block">92%</span>
          <span className="text-[10px] opacity-80 mt-1 block">Dew point is 56°.</span>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] opacity-75 uppercase">
            <Eye className="w-3.5 h-3.5" />
            <span>Visibility</span>
          </div>
          <span className="text-2xl font-light mt-1 block">3 mi</span>
          <span className="text-[10px] opacity-80 mt-1 block">Reduced in downpour.</span>
        </div>
      </div>
    </div>
  );
};
