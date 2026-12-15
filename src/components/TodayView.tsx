import React from 'react';
import { WeatherWidget, CalendarWidget, FitnessWidget, BatteryWidget } from './Widgets';

interface TodayViewProps {
  onOpenApp: (appId: string) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({ onOpenApp }) => {
  return (
    <div className="w-full h-full flex flex-col pt-1 pb-16 px-4 space-y-3.5 overflow-y-auto no-scrollbar select-none">
      <WeatherWidget onOpenApp={onOpenApp} />
      <CalendarWidget onOpenApp={onOpenApp} />
      <FitnessWidget onOpenApp={onOpenApp} />
      <BatteryWidget />
    </div>
  );
};
