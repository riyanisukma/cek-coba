import React, { useState, useEffect } from 'react';
import { Wifi } from 'lucide-react';

interface StatusBarProps {
  onOpenControlCenter?: () => void;
  onOpenNotifications?: () => void;
  textColor?: 'light' | 'dark';
}

export const StatusBar: React.FC<StatusBarProps> = ({
  onOpenControlCenter,
  onOpenNotifications,
  textColor = 'light',
}) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      // standard 12hr or 24hr format
      const formatted = `${hours % 12 || 12}:${minutes < 10 ? '0' : ''}${minutes}`;
      setTimeStr(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const textClass = textColor === 'light' ? 'text-white' : 'text-neutral-900';

  return (
    <div className={`relative z-40 w-full px-7 pt-3.5 pb-2 flex items-center justify-between text-xs font-semibold select-none ${textClass}`}>
      {/* Left Slot: Time (opens Notification Center on click) */}
      <div
        onClick={onOpenNotifications}
        className="cursor-pointer hover:opacity-80 active:scale-95 transition-all flex items-center gap-1 group"
        title="Click to view Notifications"
      >
        <span className="tracking-tight text-[15px] font-semibold font-sans">{timeStr}</span>
      </div>

      {/* Right Slot: Cellular, Wi-Fi, Battery (opens Control Center on click) */}
      <div
        onClick={onOpenControlCenter}
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 active:scale-95 transition-all group"
        title="Click to open Control Center"
      >
        {/* Cellular 4 bars */}
        <div className="flex items-end gap-[1.5px] h-3">
          <div className="w-[3px] h-[3px] bg-current rounded-[0.5px]" />
          <div className="w-[3px] h-[5px] bg-current rounded-[0.5px]" />
          <div className="w-[3px] h-[8px] bg-current rounded-[0.5px]" />
          <div className="w-[3px] h-[11px] bg-current rounded-[0.5px]" />
        </div>

        {/* 5G label */}
        <span className="text-[10px] font-bold tracking-tight">5G</span>

        {/* Wi-Fi */}
        <Wifi className="w-3.5 h-3.5 stroke-[2.5]" />

        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="w-6 h-3 rounded-[4px] border-[1.5px] border-current p-[1px] flex items-center">
            <div className="h-full w-[94%] bg-current rounded-[1px]" />
          </div>
          <div className="w-[1.5px] h-1 bg-current rounded-r-[1px] -ml-[1px]" />
        </div>
      </div>
    </div>
  );
};
