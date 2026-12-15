import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, X, Timer as TimerIcon, Volume2, Check } from 'lucide-react';
import { DynamicIslandMode } from '../types/ios';

interface DynamicIslandProps {
  mode: DynamicIslandMode;
  setMode: (mode: DynamicIslandMode) => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  timerSeconds: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

export const DynamicIsland: React.FC<DynamicIslandProps> = ({
  mode,
  setMode,
  isPlayingMusic,
  onToggleMusic,
  timerSeconds,
  isTimerRunning,
  onToggleTimer,
  onResetTimer,
}) => {
  const [faceIdSuccess, setFaceIdSuccess] = useState(false);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleIslandClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (mode === 'expanded-music' || mode === 'expanded-timer') {
      setMode(isPlayingMusic ? 'music' : isTimerRunning ? 'timer' : 'idle');
    } else if (isPlayingMusic) {
      setMode('expanded-music');
    } else if (isTimerRunning) {
      setMode('expanded-timer');
    } else {
      // Trigger FaceID animation
      setFaceIdSuccess(true);
      setTimeout(() => setFaceIdSuccess(false), 1600);
    }
  };

  const isExpanded = mode === 'expanded-music' || mode === 'expanded-timer';

  return (
    <div className="absolute top-2.5 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] select-none">
      <div
        onClick={handleIslandClick}
        className={`bg-black text-white rounded-full flex items-center justify-between shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer overflow-hidden border border-neutral-800/60 ${
          isExpanded
            ? 'w-[340px] h-[160px] rounded-[38px] p-4 flex-col justify-between'
            : isPlayingMusic || isTimerRunning
            ? 'w-[200px] h-[34px] px-3'
            : faceIdSuccess
            ? 'w-[140px] h-[34px] px-3.5'
            : 'w-[116px] h-[32px] px-2.5'
        }`}
      >
        {/* COMPACT RESTING STATE */}
        {!isExpanded && (
          <div className="w-full flex items-center justify-between text-xs">
            {/* Left slot */}
            {isPlayingMusic ? (
              <div className="flex items-center gap-1.5">
                <img
                  src="/src/assets/images/ios_album_cover_1793170868249.jpg"
                  alt="album cover"
                  referrerPolicy="no-referrer"
                  className="w-4 h-4 rounded-full object-cover animate-[spin_8s_linear_infinite]"
                />
              </div>
            ) : isTimerRunning ? (
              <div className="flex items-center gap-1 text-amber-400">
                <TimerIcon className="w-3.5 h-3.5" />
              </div>
            ) : faceIdSuccess ? (
              <div className="flex items-center gap-1.5 text-emerald-400">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span className="text-[11px] font-medium text-white">Unlocked</span>
              </div>
            ) : (
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-800" />
            )}

            {/* Hardware camera sensor indicator dot */}
            <div className="w-3 h-3 rounded-full bg-[#0a0a0f] ring-1 ring-[#141420] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-950/70" />
            </div>

            {/* Right slot */}
            {isPlayingMusic ? (
              <div className="flex items-end gap-0.5 h-3">
                <div className="w-0.5 bg-lime-400 rounded-full animate-[bounce_0.6s_ease-in-out_infinite]" style={{ height: '70%' }} />
                <div className="w-0.5 bg-lime-400 rounded-full animate-[bounce_0.8s_ease-in-out_infinite_0.1s]" style={{ height: '100%' }} />
                <div className="w-0.5 bg-lime-400 rounded-full animate-[bounce_0.5s_ease-in-out_infinite_0.2s]" style={{ height: '50%' }} />
              </div>
            ) : isTimerRunning ? (
              <span className="text-[11px] font-semibold tabular-nums text-amber-400">
                {formatTimer(timerSeconds)}
              </span>
            ) : (
              <div className="w-2 h-2 rounded-full bg-[#050505]" />
            )}
          </div>
        )}

        {/* EXPANDED MUSIC VIEW */}
        {mode === 'expanded-music' && (
          <div className="w-full h-full flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/src/assets/images/ios_album_cover_1793170868249.jpg"
                  alt="album cover"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover shadow-md shadow-pink-500/20"
                />
                <div>
                  <h4 className="text-sm font-semibold tracking-tight text-white leading-tight">Echoes of Neon</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Luna Eclipse — Midnight Horizon</p>
                </div>
              </div>
              <button
                onClick={() => setMode('music')}
                className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrub line */}
            <div className="w-full space-y-1">
              <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full w-2/5 animate-pulse" />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 tabular-nums">
                <span>1:24</span>
                <span>-2:18</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 pb-1">
              <button className="text-neutral-400 hover:text-white transition-colors">
                <SkipBack className="w-5 h-5 fill-current" />
              </button>
              <button
                onClick={onToggleMusic}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                {isPlayingMusic ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
              </button>
              <button className="text-neutral-400 hover:text-white transition-colors">
                <SkipForward className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>
        )}

        {/* EXPANDED TIMER VIEW */}
        {mode === 'expanded-timer' && (
          <div className="w-full h-full flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <TimerIcon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Timer</h4>
                  <span className="text-2xl font-light tabular-nums text-white">{formatTimer(timerSeconds)}</span>
                </div>
              </div>
              <button
                onClick={() => setMode('timer')}
                className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={onResetTimer}
                className="px-4 py-1.5 rounded-full bg-neutral-800 text-neutral-300 text-xs font-medium hover:bg-neutral-700 active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={onToggleTimer}
                className={`px-5 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-all ${
                  isTimerRunning ? 'bg-amber-500 text-black' : 'bg-emerald-500 text-black'
                }`}
              >
                {isTimerRunning ? 'Pause' : 'Resume'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
