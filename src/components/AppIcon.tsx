import React, { useEffect, useState } from 'react';
import { 
  Phone, MessageSquare, Compass, Music, Camera, Mail, 
  MapPin, CloudSun, CheckSquare, FileText, TrendingUp, 
  Calculator, Heart, ShoppingBag, Folder, Zap, Calendar, 
  CreditCard, Radio, Settings as SettingsIcon, X
} from 'lucide-react';
import { AppItem } from '../types/ios';

interface AppIconProps {
  app: AppItem;
  isJiggle?: boolean;
  onOpenApp?: (appId: string) => void;
  onDeleteApp?: (appId: string) => void;
  size?: 'normal' | 'dock' | 'mini';
}

export const AppIcon: React.FC<AppIconProps> = ({
  app,
  isJiggle = false,
  onOpenApp,
  onDeleteApp,
  size = 'normal',
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    if (app.iconType === 'clock') {
      const interval = setInterval(() => setTime(new Date()), 1000);
      return () => clearInterval(interval);
    }
  }, [app.iconType]);

  const renderIconGraphic = () => {
    switch (app.iconType) {
      case 'messages':
        return (
          <div className="w-full h-full bg-gradient-to-b from-green-400 to-green-600 flex items-center justify-center text-white shadow-sm">
            <MessageSquare className="w-7 h-7 fill-white text-white drop-shadow-sm" />
          </div>
        );
      case 'phone':
        return (
          <div className="w-full h-full bg-gradient-to-b from-emerald-400 to-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Phone className="w-6 h-6 fill-white text-white drop-shadow-sm" />
          </div>
        );
      case 'safari':
        return (
          <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#3b82f6_0%,#1d4ed8_100%)] opacity-90" />
            <div className="relative z-10 w-9 h-9 border border-white/40 rounded-full flex items-center justify-center">
              <Compass className="w-8 h-8 text-red-500 animate-[spin_16s_linear_infinite]" />
            </div>
          </div>
        );
      case 'music':
        return (
          <div className="w-full h-full bg-gradient-to-tr from-pink-500 via-rose-500 to-red-500 flex items-center justify-center text-white">
            <Music className="w-7 h-7 text-white fill-white drop-shadow" />
          </div>
        );
      case 'photos':
        return (
          <div className="w-full h-full bg-white flex items-center justify-center relative overflow-hidden">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 to-pink-500 opacity-80 blur-[0.5px]" />
              <div className="absolute top-1 left-2 w-4 h-4 rounded-full bg-cyan-400 mix-blend-multiply opacity-80" />
              <div className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-yellow-400 mix-blend-multiply opacity-80" />
              <div className="absolute bottom-1 left-1 w-4 h-4 rounded-full bg-rose-500 mix-blend-multiply opacity-80" />
            </div>
          </div>
        );
      case 'camera':
        return (
          <div className="w-full h-full bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 flex items-center justify-center text-slate-800">
            <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-slate-900 border border-blue-400/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-300/80" />
              </div>
            </div>
            <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
        );
      case 'mail':
        return (
          <div className="w-full h-full bg-gradient-to-b from-blue-400 to-blue-600 flex items-center justify-center text-white">
            <Mail className="w-7 h-7 text-white fill-white/20" />
          </div>
        );
      case 'settings':
        return (
          <div className="w-full h-full bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 flex items-center justify-center text-slate-800">
            <SettingsIcon className="w-7 h-7 text-slate-700 animate-[spin_24s_linear_infinite]" />
          </div>
        );
      case 'weather':
        return (
          <div className="w-full h-full bg-gradient-to-b from-sky-400 to-blue-600 flex items-center justify-center text-white">
            <CloudSun className="w-7 h-7 text-amber-300 fill-amber-300/40" />
          </div>
        );
      case 'clock': {
        const seconds = time.getSeconds();
        const minutes = time.getMinutes();
        const hours = time.getHours() % 12;
        const secAngle = seconds * 6;
        const minAngle = minutes * 6 + seconds * 0.1;
        const hrAngle = hours * 30 + minutes * 0.5;

        return (
          <div className="w-full h-full bg-black flex items-center justify-center relative p-1">
            <div className="w-full h-full rounded-full border border-neutral-700 relative flex items-center justify-center">
              {/* Hour hand */}
              <div
                className="absolute w-1 bg-white rounded-full origin-bottom"
                style={{
                  height: '28%',
                  bottom: '50%',
                  transform: `rotate(${hrAngle}deg)`,
                }}
              />
              {/* Minute hand */}
              <div
                className="absolute w-0.5 bg-neutral-300 rounded-full origin-bottom"
                style={{
                  height: '38%',
                  bottom: '50%',
                  transform: `rotate(${minAngle}deg)`,
                }}
              />
              {/* Second hand */}
              <div
                className="absolute w-[1px] bg-orange-500 rounded-full origin-bottom"
                style={{
                  height: '42%',
                  bottom: '50%',
                  transform: `rotate(${secAngle}deg)`,
                }}
              />
              {/* Center pin */}
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 z-10" />
            </div>
          </div>
        );
      }
      case 'notes':
        return (
          <div className="w-full h-full bg-white flex flex-col overflow-hidden">
            <div className="h-2.5 bg-amber-400 w-full" />
            <div className="flex-1 p-1.5 flex flex-col justify-around">
              <div className="h-0.5 bg-amber-100 rounded-full w-full" />
              <div className="h-0.5 bg-amber-100 rounded-full w-4/5" />
              <div className="h-0.5 bg-amber-100 rounded-full w-3/4" />
            </div>
          </div>
        );
      case 'maps':
        return (
          <div className="w-full h-full bg-emerald-100 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:8px_8px]" />
            <div className="absolute h-full w-2.5 bg-amber-300 rotate-45 transform origin-center shadow-xs" />
            <div className="relative z-10 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center shadow-md">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        );
      case 'reminders':
        return (
          <div className="w-full h-full bg-white flex flex-col justify-center items-center gap-1 p-2">
            <div className="flex items-center gap-1.5 w-full">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <div className="h-1 bg-slate-200 rounded-full flex-1" />
            </div>
            <div className="flex items-center gap-1.5 w-full">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="h-1 bg-slate-200 rounded-full flex-1" />
            </div>
            <div className="flex items-center gap-1.5 w-full">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <div className="h-1 bg-slate-200 rounded-full flex-1" />
            </div>
          </div>
        );
      case 'calculator':
        return (
          <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center gap-1 p-2 text-white">
            <div className="grid grid-cols-2 gap-1 w-full h-full place-items-center">
              <span className="text-[11px] font-bold text-orange-400">÷</span>
              <span className="text-[11px] font-bold text-orange-400">×</span>
              <span className="text-[11px] font-bold text-orange-400">−</span>
              <span className="text-[11px] font-bold text-orange-400">+</span>
            </div>
          </div>
        );
      case 'health':
        return (
          <div className="w-full h-full bg-white flex items-center justify-center">
            <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
          </div>
        );
      case 'stocks':
        return (
          <div className="w-full h-full bg-black flex flex-col justify-end p-2">
            <div className="flex items-end gap-1 h-6">
              <div className="w-1.5 bg-emerald-500 h-2 rounded-xs" />
              <div className="w-1.5 bg-emerald-500 h-4 rounded-xs" />
              <div className="w-1.5 bg-emerald-500 h-3 rounded-xs" />
              <div className="w-1.5 bg-emerald-500 h-6 rounded-xs" />
            </div>
          </div>
        );
      case 'appstore':
        return (
          <div className="w-full h-full bg-gradient-to-b from-blue-500 to-sky-600 flex items-center justify-center text-white">
            <span className="text-2xl font-black italic tracking-tighter">A</span>
          </div>
        );
      case 'podcasts':
        return (
          <div className="w-full h-full bg-gradient-to-b from-purple-500 to-indigo-700 flex items-center justify-center text-white">
            <Radio className="w-7 h-7 text-white" />
          </div>
        );
      case 'files':
        return (
          <div className="w-full h-full bg-white flex items-center justify-center text-blue-500">
            <Folder className="w-7 h-7 fill-blue-500 text-blue-500" />
          </div>
        );
      case 'shortcuts':
        return (
          <div className="w-full h-full bg-gradient-to-tr from-pink-500 via-rose-500 to-cyan-400 flex items-center justify-center text-white">
            <Zap className="w-6 h-6 fill-white" />
          </div>
        );
      case 'calendar': {
        const today = new Date();
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        return (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center shadow-xs">
            <span className="text-[9px] font-bold tracking-wider text-rose-600 uppercase">
              {days[today.getDay()]}
            </span>
            <span className="text-2xl font-light text-neutral-900 leading-none mt-0.5">
              {today.getDate()}
            </span>
          </div>
        );
      }
      case 'wallet':
        return (
          <div className="w-full h-full bg-black flex flex-col items-center justify-center p-1.5">
            <CreditCard className="w-6 h-6 text-amber-400" />
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-neutral-700 flex items-center justify-center text-white font-bold text-sm">
            {app.name[0]}
          </div>
        );
    }
  };

  const iconDimensions = size === 'dock' 
    ? 'w-14 h-14' 
    : size === 'mini' 
    ? 'w-10 h-10' 
    : 'w-14 h-14';

  const isAltJiggle = app.id.charCodeAt(0) % 2 === 0;

  return (
    <div
      className={`flex flex-col items-center group relative cursor-pointer select-none transition-transform duration-150 active:scale-95 ${
        isJiggle ? (isAltJiggle ? 'animate-jiggle-alt' : 'animate-jiggle') : ''
      }`}
      onClick={() => {
        if (!isJiggle && onOpenApp) {
          onOpenApp(app.id);
        }
      }}
    >
      {/* Delete Badge in Jiggle Mode */}
      {isJiggle && app.canDelete !== false && onDeleteApp && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteApp(app.id);
          }}
          className="absolute -top-1.5 -left-1.5 z-30 w-5 h-5 rounded-full bg-neutral-400 text-white flex items-center justify-center shadow-md hover:bg-neutral-500 transition-colors"
          title={`Remove ${app.name}`}
        >
          <X className="w-3 h-3 stroke-[3]" />
        </button>
      )}

      {/* App Squircle Shell */}
      <div
        className={`${iconDimensions} ios-squircle overflow-hidden relative shadow-md shadow-black/30 ring-1 ring-black/10`}
      >
        {renderIconGraphic()}

        {/* Gloss highlight overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/15 pointer-events-none" />
      </div>

      {/* Unread notification badge */}
      {app.badge && app.badge > 0 && !isJiggle && (
        <div className="absolute -top-1 -right-1 z-20 min-w-5 h-5 px-1 bg-red-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center border-2 border-transparent shadow-sm">
          {app.badge}
        </div>
      )}

      {/* App Label (hidden in dock) */}
      {size !== 'dock' && (
        <span className="text-[11px] font-medium tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] mt-1.5 text-center truncate max-w-[68px]">
          {app.name}
        </span>
      )}
    </div>
  );
};
