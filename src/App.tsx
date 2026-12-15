import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Plus, Check, Smartphone, Maximize2, Minimize2, 
  Lock, RotateCw, Volume2, Flashlight as FlashlightIcon, Info, Sparkles 
} from 'lucide-react';
import { AppItem, DynamicIslandMode, NotificationItem, WallpaperOption } from './types/ios';
import { 
  DOCK_APPS, HOMESCREEN_PAGE_1_APPS, 
  INITIAL_NOTIFICATIONS, WALLPAPERS 
} from './data/iosData';
import { StatusBar } from './components/StatusBar';
import { DynamicIsland } from './components/DynamicIsland';
import { AppIcon } from './components/AppIcon';
import { WeatherWidget, CalendarWidget } from './components/Widgets';
import { ControlCenter } from './components/ControlCenter';
import { NotificationCenter } from './components/NotificationCenter';
import { SpotlightSearch } from './components/SpotlightSearch';
import { LockScreen } from './components/LockScreen';

// Apps
import { CameraApp } from './components/apps/CameraApp';
import { CalculatorApp } from './components/apps/CalculatorApp';
import { WeatherApp } from './components/apps/WeatherApp';
import { PhotosApp } from './components/apps/PhotosApp';
import { NotesApp } from './components/apps/NotesApp';
import { MusicApp } from './components/apps/MusicApp';
import { SettingsApp } from './components/apps/SettingsApp';
import { MessagesApp } from './components/apps/MessagesApp';
import { ClockApp } from './components/apps/ClockApp';
import { GenericModalApp } from './components/apps/GenericModalApp';

export default function App() {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isJiggleMode, setIsJiggleMode] = useState<boolean>(false);

  // System Drawer States
  const [controlCenterOpen, setControlCenterOpen] = useState<boolean>(false);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState<boolean>(false);
  const [spotlightOpen, setSpotlightOpen] = useState<boolean>(false);

  // Dynamic Island & Media
  const [dynamicIslandMode, setDynamicIslandMode] = useState<DynamicIslandMode>('idle');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(300);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Hardware / System settings
  const [wifi, setWifi] = useState<boolean>(true);
  const [bluetooth, setBluetooth] = useState<boolean>(true);
  const [airplane, setAirplane] = useState<boolean>(false);
  const [cellular, setCellular] = useState<boolean>(true);
  const [flashlight, setFlashlight] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(85);
  const [volume, setVolume] = useState<number>(70);

  // Wallpaper & Customization
  const [currentWallpaper, setCurrentWallpaper] = useState<WallpaperOption>(WALLPAPERS[0]);
  const [page1Apps, setPage1Apps] = useState<AppItem[]>(HOMESCREEN_PAGE_1_APPS);
  const [dockApps, setDockApps] = useState<AppItem[]>(DOCK_APPS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Frame presentation mode
  const [showDeviceFrame, setShowDeviceFrame] = useState<boolean>(true);

  // Timer interval countdown
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  // Sync Dynamic Island mode with active activities
  useEffect(() => {
    if (dynamicIslandMode === 'expanded-music' || dynamicIslandMode === 'expanded-timer') {
      return;
    }
    if (isPlayingMusic) {
      setDynamicIslandMode('music');
    } else if (isTimerRunning) {
      setDynamicIslandMode('timer');
    } else {
      setDynamicIslandMode('idle');
    }
  }, [isPlayingMusic, isTimerRunning]);

  // Handle App Opening
  const handleOpenApp = (appId: string) => {
    if (isJiggleMode) return;
    setActiveApp(appId);
    setControlCenterOpen(false);
    setNotificationCenterOpen(false);
    setSpotlightOpen(false);
  };

  // Close active app back to homescreen
  const handleCloseApp = () => {
    setActiveApp(null);
  };

  // Remove app in jiggle mode
  const handleDeleteApp = (appId: string) => {
    setPage1Apps((prev) => prev.filter((a) => a.id !== appId));
  };

  // Reset apps if needed
  const handleResetApps = () => {
    setPage1Apps(HOMESCREEN_PAGE_1_APPS);
    setDockApps(DOCK_APPS);
  };

  // Hardware buttons actions
  const handlePowerButton = () => {
    setIsLocked(!isLocked);
    if (!isLocked) {
      setActiveApp(null);
      setControlCenterOpen(false);
      setNotificationCenterOpen(false);
      setSpotlightOpen(false);
      setIsJiggleMode(false);
    }
  };

  const handleVolumeUp = () => setVolume((v) => Math.min(100, v + 10));
  const handleVolumeDown = () => setVolume((v) => Math.max(0, v - 10));
  const handleActionButton = () => setFlashlight((f) => !f);

  const allApps = [...page1Apps, ...dockApps];

  return (
    <div className="w-screen h-screen bg-[#07090e] text-slate-100 flex flex-col items-center justify-center relative overflow-hidden select-none font-sans">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#18233c_0%,#090c14_80%)] pointer-events-none" />

      {/* Top Toolbar for Desktop Controls */}
      <header className="absolute top-3 left-0 right-0 z-30 px-6 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
            <Smartphone className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white flex items-center gap-2">
              iPhone 16 Pro Simulator
              <span className="text-[10px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                iOS 18.2
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">Interactive homescreen, Dynamic Island & apps</p>
          </div>
        </div>

        {/* Quick Toolbar Actions */}
        <div className="flex items-center gap-2">
          {/* Lock / Unlock Switch */}
          <button
            onClick={handlePowerButton}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all shadow-sm ${
              isLocked
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{isLocked ? 'Locked' : 'Lock Phone'}</span>
          </button>

          {/* Flashlight status indicator */}
          <button
            onClick={() => setFlashlight(!flashlight)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all shadow-sm ${
              flashlight
                ? 'bg-amber-400 text-neutral-900 border-amber-400 shadow-amber-400/30'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <FlashlightIcon className="w-3.5 h-3.5" />
            <span>Torch {flashlight ? 'ON' : 'OFF'}</span>
          </button>

          {/* Frame Toggle */}
          <button
            onClick={() => setShowDeviceFrame(!showDeviceFrame)}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all flex items-center gap-1.5"
            title="Toggle iPhone Chassis Frame"
          >
            {showDeviceFrame ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{showDeviceFrame ? 'Hide Frame' : 'Show Frame'}</span>
          </button>
        </div>
      </header>

      {/* Main iPhone Presentation Container */}
      <div className="relative flex items-center justify-center p-2 mt-8 sm:mt-10">
        {/* Flashlight Physical Beam Simulation */}
        {flashlight && (
          <div className="absolute -top-32 right-1/4 w-48 h-48 bg-amber-200/25 blur-3xl rounded-full pointer-events-none animate-pulse" />
        )}

        {/* Outer Titanium Chassis */}
        <div
          className={`relative transition-all duration-300 ${
            showDeviceFrame
              ? 'w-[390px] h-[814px] bg-[#1a1c23] rounded-[56px] p-[10px] shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_0_2px_#383b47,0_0_0_4px_#1f2129] ring-1 ring-white/10'
              : 'w-[375px] h-[800px] rounded-[44px] overflow-hidden shadow-2xl'
          }`}
        >
          {/* Physical Side Buttons on Hardware Frame */}
          {showDeviceFrame && (
            <>
              {/* Action Button (Top Left) */}
              <button
                onClick={handleActionButton}
                className="absolute -left-[14px] top-[115px] w-[5px] h-[30px] bg-[#2a2d38] hover:bg-amber-400 active:scale-95 rounded-l-md transition-colors"
                title="Action Button (Torch)"
              />

              {/* Volume Up Button (Middle Left) */}
              <button
                onClick={handleVolumeUp}
                className="absolute -left-[14px] top-[165px] w-[5px] h-[50px] bg-[#2a2d38] hover:bg-slate-500 active:scale-95 rounded-l-md transition-colors"
                title="Volume Up"
              />

              {/* Volume Down Button (Lower Left) */}
              <button
                onClick={handleVolumeDown}
                className="absolute -left-[14px] top-[228px] w-[5px] h-[50px] bg-[#2a2d38] hover:bg-slate-500 active:scale-95 rounded-l-md transition-colors"
                title="Volume Down"
              />

              {/* Power / Lock Button (Right Side) */}
              <button
                onClick={handlePowerButton}
                className="absolute -right-[14px] top-[180px] w-[5px] h-[75px] bg-[#2a2d38] hover:bg-red-400 active:scale-95 rounded-r-md transition-colors"
                title="Power / Lock Screen"
              />
            </>
          )}

          {/* INNER OLED SCREEN CANVAS */}
          <div
            className={`w-full h-full relative overflow-hidden rounded-[46px] flex flex-col justify-between bg-black ${
              brightness < 50 ? 'brightness-90' : 'brightness-100'
            }`}
            style={{
              background: currentWallpaper.type === 'gradient'
                ? currentWallpaper.gradient || '#000'
                : undefined,
            }}
          >
            {currentWallpaper.type === 'image' && currentWallpaper.url && (
              <img
                src={currentWallpaper.url}
                alt={currentWallpaper.name}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-contain object-center pointer-events-none"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 82%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 82%, transparent 100%)',
                }}
              />
            )}

            {/* Screen Glass Luster Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 pointer-events-none z-30" />

            {/* DYNAMIC ISLAND */}
            <DynamicIsland
              mode={dynamicIslandMode}
              setMode={setDynamicIslandMode}
              isPlayingMusic={isPlayingMusic}
              onToggleMusic={() => setIsPlayingMusic(!isPlayingMusic)}
              timerSeconds={timerSeconds}
              isTimerRunning={isTimerRunning}
              onToggleTimer={() => setIsTimerRunning(!isTimerRunning)}
              onResetTimer={() => {
                setIsTimerRunning(false);
                setTimerSeconds(300);
              }}
            />

            {/* STATUS BAR */}
            <StatusBar
              onOpenControlCenter={() => setControlCenterOpen(true)}
              onOpenNotifications={() => setNotificationCenterOpen(true)}
              textColor={currentWallpaper.textColor}
            />

            {/* Jiggle Mode Header Bar */}
            {isJiggleMode && !activeApp && !isLocked && (
              <div className="px-6 py-1 flex items-center justify-between z-20 animate-in fade-in">
                <button
                  onClick={handleResetApps}
                  className="w-8 h-8 rounded-full bg-neutral-800/80 backdrop-blur-md text-white flex items-center justify-center hover:bg-neutral-700 shadow-md"
                  title="Restore default apps"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsJiggleMode(false)}
                  className="px-3 py-1 bg-white text-black font-bold text-xs rounded-full shadow-md hover:bg-neutral-200 transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {/* MAIN HOMESCREEN CONTENT */}
            <main
              className="flex-1 w-full relative overflow-hidden"
              onContextMenu={(e) => {
                e.preventDefault();
                setIsJiggleMode(true);
              }}
            >
              {/* PRIMARY HOMESCREEN (Widgets + Apps) */}
              <div className="w-full h-full px-4 pt-1 flex flex-col justify-between">
                {/* Top 2x2 Widgets Row */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <WeatherWidget onOpenApp={handleOpenApp} />
                  <CalendarWidget onOpenApp={handleOpenApp} />
                </div>

                {/* 4x3 App Icons Grid */}
                <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                  {page1Apps.map((app) => (
                    <AppIcon
                      key={app.id}
                      app={app}
                      isJiggle={isJiggleMode}
                      onOpenApp={handleOpenApp}
                      onDeleteApp={handleDeleteApp}
                    />
                  ))}
                </div>

                <div className="flex-1" />
              </div>
            </main>

            {/* HOMESCREEN BOTTOM BAR: SPOTLIGHT SEARCH */}
            {!activeApp && !isLocked && (
              <div className="flex flex-col items-center gap-1.5 pb-2 z-20">
                {/* Search Capsule Button */}
                <button
                  onClick={() => setSpotlightOpen(true)}
                  className="bg-black/35 hover:bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 flex items-center gap-1.5 text-white/90 text-xs font-medium shadow-md active:scale-95 transition-all"
                >
                  <Search className="w-3 h-3 text-white/80" />
                  <span className="text-[11px] font-semibold tracking-tight">Search</span>
                </button>
              </div>
            )}

            {/* FROSTED GLASS DOCK (Bottom 4 Apps) */}
            {!activeApp && !isLocked && (
              <div className="px-4 pb-4 z-20">
                <div className="bg-white/20 dark:bg-black/30 backdrop-blur-2xl rounded-[32px] p-3 border border-white/20 shadow-xl flex items-center justify-around">
                  {dockApps.map((app) => (
                    <AppIcon
                      key={app.id}
                      app={app}
                      size="dock"
                      isJiggle={isJiggleMode}
                      onOpenApp={handleOpenApp}
                      onDeleteApp={handleDeleteApp}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* BOTTOM HOME INDICATOR BAR */}
            <div
              onClick={handleCloseApp}
              className="w-full flex items-center justify-center pb-2 pt-1 z-50 cursor-pointer group"
              title="Click or swipe to go Home"
            >
              <div className="w-34 h-1 bg-white/70 group-hover:bg-white group-hover:w-38 rounded-full shadow-md transition-all duration-200" />
            </div>

            {/* MODAL / RUNNING APP INTERFACE */}
            {activeApp && (
              <div className="animate-in zoom-in-95 duration-200">
                {activeApp === 'camera' && (
                  <CameraApp onClose={handleCloseApp} onOpenPhotos={() => setActiveApp('photos')} />
                )}
                {activeApp === 'calculator' && <CalculatorApp onClose={handleCloseApp} />}
                {activeApp === 'weather' && <WeatherApp />}
                {activeApp === 'photos' && <PhotosApp />}
                {activeApp === 'notes' && <NotesApp />}
                {activeApp === 'music' && (
                  <MusicApp
                    isPlaying={isPlayingMusic}
                    onTogglePlay={() => setIsPlayingMusic(!isPlayingMusic)}
                    volume={volume}
                    setVolume={setVolume}
                  />
                )}
                {activeApp === 'settings' && (
                  <SettingsApp
                    wifi={wifi}
                    setWifi={setWifi}
                    bluetooth={bluetooth}
                    setBluetooth={setBluetooth}
                    airplane={airplane}
                    setAirplane={setAirplane}
                    cellular={cellular}
                    setCellular={setCellular}
                    currentWallpaper={currentWallpaper}
                    onSelectWallpaper={setCurrentWallpaper}
                  />
                )}
                {activeApp === 'messages' && <MessagesApp />}
                {activeApp === 'clock' && (
                  <ClockApp
                    timerSeconds={timerSeconds}
                    isTimerRunning={isTimerRunning}
                    onToggleTimer={() => setIsTimerRunning(!isTimerRunning)}
                    onResetTimer={() => {
                      setIsTimerRunning(false);
                      setTimerSeconds(300);
                    }}
                    onSetTimerDuration={(sec) => {
                      setTimerSeconds(sec);
                      setIsTimerRunning(true);
                    }}
                  />
                )}
                {/* Generic App support for Safari, Maps, Health, Stocks, Reminders, etc. */}
                {![
                  'camera', 'calculator', 'weather', 'photos', 
                  'notes', 'music', 'settings', 'messages', 'clock'
                ].includes(activeApp) && (
                  <GenericModalApp appId={activeApp} onClose={handleCloseApp} />
                )}
              </div>
            )}

            {/* SYSTEM OVERLAYS */}
            {/* Control Center */}
            <ControlCenter
              isOpen={controlCenterOpen}
              onClose={() => setControlCenterOpen(false)}
              wifi={wifi}
              setWifi={setWifi}
              bluetooth={bluetooth}
              setBluetooth={setBluetooth}
              airplane={airplane}
              setAirplane={setAirplane}
              cellular={cellular}
              setCellular={setCellular}
              flashlight={flashlight}
              setFlashlight={setFlashlight}
              brightness={brightness}
              setBrightness={setBrightness}
              volume={volume}
              setVolume={setVolume}
              isPlayingMusic={isPlayingMusic}
              onToggleMusic={() => setIsPlayingMusic(!isPlayingMusic)}
              onOpenApp={handleOpenApp}
            />

            {/* Notification Center */}
            <NotificationCenter
              isOpen={notificationCenterOpen}
              onClose={() => setNotificationCenterOpen(false)}
              notifications={notifications}
              onClearNotification={(id) =>
                setNotifications((prev) => prev.filter((n) => n.id !== id))
              }
              onClearAll={() => setNotifications([])}
              onOpenApp={handleOpenApp}
            />

            {/* Spotlight Search */}
            <SpotlightSearch
              isOpen={spotlightOpen}
              onClose={() => setSpotlightOpen(false)}
              apps={allApps}
              onOpenApp={handleOpenApp}
            />

            {/* Lock Screen */}
            <LockScreen
              isLocked={isLocked}
              onUnlock={() => setIsLocked(false)}
              onOpenApp={handleOpenApp}
              flashlight={flashlight}
              setFlashlight={setFlashlight}
              notifications={notifications}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
