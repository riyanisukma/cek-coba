import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Share2, ListMusic, MessageSquare } from 'lucide-react';

interface MusicAppProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  volume: number;
  setVolume: (v: number) => void;
}

export const MusicApp: React.FC<MusicAppProps> = ({
  isPlaying,
  onTogglePlay,
  volume,
  setVolume,
}) => {
  const [showLyrics, setShowLyrics] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const lyrics = [
    "Dancing through the neon haze",
    "Signals crossing in the midnight maze",
    "You reach out through the frequency",
    "Where the pulse meets electric symphony",
    "We ignite the dark into chromatic light",
  ];

  return (
    <div className="absolute inset-0 z-40 bg-gradient-to-b from-indigo-950 via-purple-950 to-black text-white flex flex-col justify-between pt-14 pb-12 px-6 select-none overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs text-neutral-400">
        <span className="font-semibold uppercase tracking-wider text-pink-400">Now Playing</span>
        <button
          onClick={() => setShowLyrics(!showLyrics)}
          className={`p-1.5 rounded-lg border transition-colors ${
            showLyrics ? 'bg-white/20 border-white/30 text-white' : 'border-transparent text-neutral-400 hover:text-white'
          }`}
          title="Toggle Lyrics"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
      </div>

      {/* Main Content Area: Album Art OR Lyrics */}
      <div className="flex-1 flex flex-col items-center justify-center my-4">
        {showLyrics ? (
          <div className="w-full h-64 overflow-y-auto no-scrollbar flex flex-col justify-center space-y-4 text-center px-4">
            {lyrics.map((line, idx) => (
              <p
                key={idx}
                className={`text-lg font-bold transition-all duration-300 ${
                  idx === 2 ? 'text-white scale-105 drop-shadow-md' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        ) : (
          <div className="relative group">
            <img
              src="/src/assets/images/ios_album_cover_1793170868249.jpg"
              alt="Album cover"
              referrerPolicy="no-referrer"
              className={`w-64 h-64 rounded-3xl object-cover shadow-2xl shadow-pink-500/30 transition-transform duration-500 ${
                isPlaying ? 'scale-100' : 'scale-90 opacity-80'
              }`}
            />
          </div>
        )}
      </div>

      {/* Track Details & Heart */}
      <div className="w-full flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Echoes of Neon</h2>
          <p className="text-sm text-pink-300/80 font-medium mt-0.5">Luna Eclipse — Midnight Horizon</p>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`p-2 rounded-full transition-colors ${isLiked ? 'text-rose-500' : 'text-neutral-400 hover:text-white'}`}
        >
          <Heart className={`w-6 h-6 ${isLiked ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Scrubber */}
      <div className="w-full space-y-1 mb-6">
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
          <div className="h-full bg-white rounded-full w-1/3" />
        </div>
        <div className="flex justify-between text-[11px] text-neutral-400 tabular-nums">
          <span>1:18</span>
          <span>-2:24</span>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="w-full flex items-center justify-center gap-8 mb-6">
        <button className="text-neutral-300 hover:text-white active:scale-90 transition-transform">
          <SkipBack className="w-7 h-7 fill-current" />
        </button>

        <button
          onClick={onTogglePlay}
          className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black ml-1" />}
        </button>

        <button className="text-neutral-300 hover:text-white active:scale-90 transition-transform">
          <SkipForward className="w-7 h-7 fill-current" />
        </button>
      </div>

      {/* Volume slider */}
      <div className="w-full flex items-center gap-3 px-2">
        <Volume2 className="w-4 h-4 text-neutral-400 shrink-0" />
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full accent-white h-1 bg-white/20 rounded-lg cursor-pointer"
        />
      </div>
    </div>
  );
};
