import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Flashlight, Camera, Sun } from 'lucide-react';
import { NotificationItem } from '../types/ios';

interface LockScreenProps {
  isLocked: boolean;
  onUnlock: () => void;
  onOpenApp: (appId: string) => void;
  flashlight: boolean;
  setFlashlight: (v: boolean) => void;
  notifications: NotificationItem[];
}

export const LockScreen: React.FC<LockScreenProps> = ({
  isLocked,
  onUnlock,
  onOpenApp,
  flashlight,
  setFlashlight,
  notifications,
}) => {
  const [time, setTime] = useState(new Date());
  const [isUnlocking, setIsUnlocking] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isLocked) return null;

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const handleUnlockClick = () => {
    setIsUnlocking(true);
    setTimeout(() => {
      setIsUnlocking(false);
      onUnlock();
    }, 250);
  };

  return (
    <div
      onClick={handleUnlockClick}
      className={`absolute inset-0 z-50 flex flex-col justify-between p-6 pt-14 text-white select-none transition-all duration-300 ${
        isUnlocking ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top Lock Icon & Status */}
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 flex items-center justify-center text-white/90">
          {isUnlocking ? (
            <Unlock className="w-5 h-5 animate-bounce text-emerald-400" />
          ) : (
            <Lock className="w-5 h-5 drop-shadow-md" />
          )}
        </div>

        {/* Date */}
        <div className="flex items-center gap-1.5 mt-2 text-sm font-medium text-white/90 drop-shadow">
          <Sun className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>72°</span>
          <span>·</span>
          <span>
            {dayNames[time.getDay()]}, {monthNames[time.getMonth()]} {time.getDate()}
          </span>
        </div>

        {/* Big Clock */}
        <h1 className="text-7xl font-extralight tracking-tighter text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] mt-1 tabular-nums">
          {time.getHours() % 12 || 12}:{time.getMinutes() < 10 ? '0' : ''}{time.getMinutes()}
        </h1>

        {/* Lock Screen Widgets Row */}
        <div className="flex items-center gap-2 mt-3 bg-black/20 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/10 shadow-sm">
          <div className="flex items-center gap-1 text-xs font-medium text-white/90">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>94% Battery</span>
          </div>
          <span className="text-white/40">·</span>
          <div className="text-xs font-medium text-white/90">
            2:30 PM Next Meeting
          </div>
        </div>
      </div>

      {/* Middle: Stacked Notifications on Lockscreen */}
      <div className="w-full max-w-[340px] mx-auto space-y-2 mt-auto mb-4" onClick={(e) => e.stopPropagation()}>
        {notifications.slice(0, 2).map((n) => (
          <div
            key={n.id}
            onClick={() => {
              onUnlock();
              if (n.icon === 'messages') onOpenApp('messages');
              else if (n.icon === 'health') onOpenApp('health');
              else if (n.icon === 'calendar') onOpenApp('calendar');
            }}
            className="bg-black/40 backdrop-blur-xl border border-white/15 rounded-2xl p-3 text-white shadow-lg cursor-pointer hover:bg-black/50 transition-all active:scale-[0.98]"
          >
            <div className="flex items-center justify-between text-xs text-white/80">
              <span className="font-semibold">{n.app}</span>
              <span className="text-[10px] text-white/60">{n.time}</span>
            </div>
            <div className="mt-1">
              <h5 className="text-xs font-semibold">{n.title}</h5>
              <p className="text-[11px] text-white/80 line-clamp-1">{n.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Shortcuts & Home Bar */}
      <div className="flex flex-col items-center gap-4">
        <div className="w-full flex items-center justify-between px-2" onClick={(e) => e.stopPropagation()}>
          {/* Flashlight toggle */}
          <button
            onClick={() => setFlashlight(!flashlight)}
            className={`w-12 h-12 rounded-full backdrop-blur-xl flex items-center justify-center transition-all active:scale-90 shadow-lg ${
              flashlight
                ? 'bg-white text-neutral-900 ring-4 ring-white/50'
                : 'bg-black/40 text-white border border-white/20 hover:bg-black/60'
            }`}
          >
            <Flashlight className="w-5 h-5" />
          </button>

          {/* Camera shortcut */}
          <button
            onClick={() => {
              onUnlock();
              onOpenApp('camera');
            }}
            className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center transition-all active:scale-90 hover:bg-black/60 shadow-lg"
          >
            <Camera className="w-5 h-5" />
          </button>
        </div>

        {/* Swipe Up bar */}
        <div
          onClick={handleUnlockClick}
          className="flex flex-col items-center cursor-pointer group pb-1"
        >
          <span className="text-[11px] font-medium text-white/70 tracking-wide group-hover:text-white transition-colors">
            Swipe up or click to unlock
          </span>
          <div className="w-32 h-1 bg-white/80 rounded-full mt-2 shadow-md group-hover:bg-white group-hover:w-36 transition-all" />
        </div>
      </div>
    </div>
  );
};
