import React, { useState, useRef, useEffect } from 'react';
import { Camera as CameraIcon, RefreshCw, Zap, Image as ImageIcon, Check, Video } from 'lucide-react';

interface CameraAppProps {
  onClose: () => void;
  onOpenPhotos: () => void;
}

export const CameraApp: React.FC<CameraAppProps> = ({ onClose, onOpenPhotos }) => {
  const [zoom, setZoom] = useState<'0.5' | '1' | '3'>('1');
  const [flash, setFlash] = useState(false);
  const [mode, setMode] = useState<'PHOTO' | 'VIDEO' | 'PORTRAIT'>('PHOTO');
  const [isFlashing, setIsFlashing] = useState(false);
  const [hasCameraStream, setHasCameraStream] = useState(false);
  const [photosTaken, setPhotosTaken] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const initCamera = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false,
          });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setHasCameraStream(true);
          }
        }
      } catch {
        setHasCameraStream(false);
      }
    };

    initCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleShutter = () => {
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 150);

    // Capture frame or scenic fallback
    setPhotosTaken((prev) => [
      '/src/assets/images/ios_wallpaper_mountain_1793170867554.jpg',
      ...prev,
    ]);
  };

  return (
    <div className="absolute inset-0 z-40 bg-black flex flex-col justify-between text-white select-none overflow-hidden">
      {/* Flash overlay */}
      {isFlashing && <div className="absolute inset-0 bg-white z-50 animate-out fade-out duration-150" />}

      {/* Top Bar Controls */}
      <div className="pt-12 px-6 pb-2 flex items-center justify-between z-10 bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={() => setFlash(!flash)}
          className={`p-2 rounded-full transition-colors ${flash ? 'text-amber-400 bg-amber-400/20' : 'text-neutral-400'}`}
        >
          <Zap className="w-5 h-5" />
        </button>

        <span className="text-xs font-semibold tracking-wider text-neutral-300">
          {mode}
        </span>

        <button
          onClick={onClose}
          className="text-xs font-semibold px-2.5 py-1 bg-neutral-800/80 rounded-full text-neutral-300 hover:text-white"
        >
          Done
        </button>
      </div>

      {/* Viewfinder Window */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-neutral-950">
        {hasCameraStream ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover transition-transform duration-300 ${
              zoom === '0.5' ? 'scale-75' : zoom === '3' ? 'scale-150' : 'scale-100'
            }`}
          />
        ) : (
          <div className="relative w-full h-full">
            <img
              src="/src/assets/images/ios_wallpaper_mountain_1793170867554.jpg"
              alt="Viewfinder preview"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-transform duration-300 ${
                zoom === '0.5' ? 'scale-90' : zoom === '3' ? 'scale-125' : 'scale-100'
              }`}
            />
            {/* Viewfinder target box */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 border border-amber-400/60 rounded-2xl relative">
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-amber-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-amber-400" />
                <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-amber-400" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-amber-400" />
              </div>
            </div>
          </div>
        )}

        {/* Zoom Selector Pill */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1.5 border border-white/10 z-10">
          {(['0.5', '1', '3'] as const).map((z) => (
            <button
              key={z}
              onClick={() => setZoom(z)}
              className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                zoom === z ? 'bg-amber-400 text-black scale-105' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {z === '1' ? '1x' : `${z}`}
            </button>
          ))}
        </div>
      </div>

      {/* Modes & Shutter Bar */}
      <div className="pb-8 pt-3 bg-black flex flex-col items-center gap-4 z-10">
        {/* Mode Carousel */}
        <div className="flex items-center gap-6 text-xs font-semibold tracking-wider">
          {(['PORTRAIT', 'PHOTO', 'VIDEO'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`transition-colors ${mode === m ? 'text-amber-400 font-bold' : 'text-neutral-500'}`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Shutter controls */}
        <div className="w-full px-8 flex items-center justify-between">
          {/* Gallery thumbnail */}
          <button
            onClick={onOpenPhotos}
            className="w-12 h-12 rounded-xl border border-white/20 overflow-hidden bg-neutral-800 flex items-center justify-center group active:scale-90 transition-transform"
          >
            <img
              src="/src/assets/images/ios_wallpaper_mountain_1793170867554.jpg"
              alt="Gallery"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Shutter Button */}
          <button
            onClick={handleShutter}
            className="w-18 h-18 rounded-full border-4 border-white p-1 flex items-center justify-center active:scale-95 transition-transform"
          >
            <div
              className={`w-full h-full rounded-full transition-colors ${
                mode === 'VIDEO' ? 'bg-red-500' : 'bg-white'
              }`}
            />
          </button>

          {/* Flip Camera */}
          <button
            onClick={() => setZoom(zoom === '1' ? '0.5' : '1')}
            className="w-12 h-12 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white active:scale-90 transition-transform"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
