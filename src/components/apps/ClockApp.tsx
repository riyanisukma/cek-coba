import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, AlarmClock, Timer as TimerIcon } from 'lucide-react';

interface ClockAppProps {
  timerSeconds: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSetTimerDuration: (sec: number) => void;
}

export const ClockApp: React.FC<ClockAppProps> = ({
  timerSeconds,
  isTimerRunning,
  onToggleTimer,
  onResetTimer,
  onSetTimerDuration,
}) => {
  const [tab, setTab] = useState<'stopwatch' | 'timer' | 'world'>('stopwatch');

  // Stopwatch state
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    let interval: any = null;
    if (swRunning) {
      interval = setInterval(() => {
        setSwTime((t) => t + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [swRunning]);

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 1000) / 10);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}.${centis < 10 ? '0' : ''}${centis}`;
  };

  const handleLap = () => {
    if (swRunning) {
      setLaps([swTime, ...laps]);
    } else {
      setSwTime(0);
      setLaps([]);
    }
  };

  return (
    <div className="absolute inset-0 z-40 bg-black text-white flex flex-col justify-between pt-14 pb-12 px-4 select-none">
      {/* View Switcher */}
      {tab === 'stopwatch' && (
        <div className="flex-1 flex flex-col justify-between">
          <div className="pt-8 text-center">
            <span className="text-6xl font-extralight tracking-tight tabular-nums">
              {formatStopwatch(swTime)}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={handleLap}
              className="w-18 h-18 rounded-full bg-neutral-800 text-white font-medium text-sm flex items-center justify-center active:scale-95 transition-transform"
            >
              {swRunning ? 'Lap' : 'Reset'}
            </button>

            <button
              onClick={() => setSwRunning(!swRunning)}
              className={`w-18 h-18 rounded-full font-medium text-sm flex items-center justify-center active:scale-95 transition-transform ${
                swRunning ? 'bg-red-950 text-red-400 border border-red-500/40' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
              }`}
            >
              {swRunning ? 'Stop' : 'Start'}
            </button>
          </div>

          {/* Lap times table */}
          <div className="flex-1 overflow-y-auto no-scrollbar border-t border-neutral-800 divide-y divide-neutral-900 mt-2">
            {laps.map((lap, idx) => (
              <div key={idx} className="flex justify-between py-2.5 px-4 text-xs tabular-nums text-neutral-300">
                <span className="text-neutral-500">Lap {laps.length - idx}</span>
                <span>{formatStopwatch(lap)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'timer' && (
        <div className="flex-1 flex flex-col justify-between items-center py-8">
          <div className="text-center pt-8">
            <span className="text-6xl font-extralight tracking-tight tabular-nums text-amber-400">
              {Math.floor(timerSeconds / 60)}:{timerSeconds % 60 < 10 ? '0' : ''}{timerSeconds % 60}
            </span>
            <span className="text-xs text-neutral-500 block mt-2">Remaining</span>
          </div>

          {/* Preset Buttons */}
          <div className="flex gap-2">
            {[60, 180, 300, 600].map((s) => (
              <button
                key={s}
                onClick={() => onSetTimerDuration(s)}
                className="px-3 py-1.5 bg-neutral-900 rounded-full text-xs text-neutral-300 hover:text-white border border-neutral-800"
              >
                {s / 60}m
              </button>
            ))}
          </div>

          <div className="w-full flex items-center justify-between px-6 pt-6">
            <button
              onClick={onResetTimer}
              className="w-18 h-18 rounded-full bg-neutral-800 text-neutral-300 font-medium text-sm flex items-center justify-center active:scale-95"
            >
              Cancel
            </button>
            <button
              onClick={onToggleTimer}
              className={`w-18 h-18 rounded-full font-medium text-sm flex items-center justify-center active:scale-95 ${
                isTimerRunning ? 'bg-amber-950 text-amber-400 border border-amber-500/40' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
              }`}
            >
              {isTimerRunning ? 'Pause' : 'Start'}
            </button>
          </div>
        </div>
      )}

      {tab === 'world' && (
        <div className="flex-1 flex flex-col pt-4">
          <h2 className="text-2xl font-bold mb-3">World Clock</h2>
          <div className="space-y-3 divide-y divide-neutral-900">
            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-xs text-neutral-400">Cupertino, USA</span>
                <span className="text-sm font-semibold block">Today, +0HRS</span>
              </div>
              <span className="text-2xl font-light tabular-nums">00:05</span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <div>
                <span className="text-xs text-neutral-400">Tokyo, Japan</span>
                <span className="text-sm font-semibold block">Today, +16HRS</span>
              </div>
              <span className="text-2xl font-light tabular-nums">16:05</span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <div>
                <span className="text-xs text-neutral-400">London, UK</span>
                <span className="text-sm font-semibold block">Today, +8HRS</span>
              </div>
              <span className="text-2xl font-light tabular-nums">08:05</span>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Tabs */}
      <div className="border-t border-neutral-900 pt-2 flex items-center justify-around text-[10px] text-neutral-500">
        <button
          onClick={() => setTab('world')}
          className={`flex flex-col items-center gap-1 ${tab === 'world' ? 'text-amber-400' : ''}`}
        >
          <Clock className="w-5 h-5" />
          <span>World</span>
        </button>
        <button
          onClick={() => setTab('stopwatch')}
          className={`flex flex-col items-center gap-1 ${tab === 'stopwatch' ? 'text-amber-400' : ''}`}
        >
          <AlarmClock className="w-5 h-5" />
          <span>Stopwatch</span>
        </button>
        <button
          onClick={() => setTab('timer')}
          className={`flex flex-col items-center gap-1 ${tab === 'timer' ? 'text-amber-400' : ''}`}
        >
          <TimerIcon className="w-5 h-5" />
          <span>Timer</span>
        </button>
      </div>
    </div>
  );
};
