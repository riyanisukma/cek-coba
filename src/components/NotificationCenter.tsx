import React from 'react';
import { X, MessageSquare, Heart, Calendar, ChevronUp } from 'lucide-react';
import { NotificationItem } from '../types/ios';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onClearNotification: (id: string) => void;
  onClearAll: () => void;
  onOpenApp: (appId: string) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onClearNotification,
  onClearAll,
  onOpenApp,
}) => {
  if (!isOpen) return null;

  const now = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const getIcon = (type: string) => {
    switch (type) {
      case 'messages':
        return <MessageSquare className="w-3.5 h-3.5 text-white" />;
      case 'health':
        return <Heart className="w-3.5 h-3.5 text-white fill-white" />;
      case 'calendar':
        return <Calendar className="w-3.5 h-3.5 text-white" />;
      default:
        return <MessageSquare className="w-3.5 h-3.5 text-white" />;
    }
  };

  const getAppBg = (type: string) => {
    switch (type) {
      case 'messages':
        return 'bg-green-500';
      case 'health':
        return 'bg-rose-500';
      case 'calendar':
        return 'bg-red-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div
      onClick={onClose}
      className="absolute inset-0 z-50 bg-black/65 backdrop-blur-2xl p-5 pt-12 flex flex-col justify-between text-white animate-in fade-in duration-200 select-none overflow-y-auto no-scrollbar"
    >
      <div className="max-w-[360px] mx-auto w-full space-y-6" onClick={(e) => e.stopPropagation()}>
        {/* Date and Time Header */}
        <div className="text-center pt-2">
          <span className="text-sm font-medium text-neutral-300">
            {dayNames[now.getDay()]}, {monthNames[now.getMonth()]} {now.getDate()}
          </span>
          <h2 className="text-6xl font-light tracking-tight text-white mt-1 tabular-nums">
            {now.getHours() % 12 || 12}:{now.getMinutes() < 10 ? '0' : ''}{now.getMinutes()}
          </h2>
        </div>

        {/* Notifications Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Notification Center
            </span>
            {notifications.length > 0 && (
              <button
                onClick={onClearAll}
                className="w-5 h-5 rounded-full bg-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center transition-colors"
                title="Clear all"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="bg-neutral-800/40 rounded-2xl p-6 text-center border border-white/5">
              <span className="text-xs text-neutral-400 font-medium">No Older Notifications</span>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  onClose();
                  if (n.icon === 'messages') onOpenApp('messages');
                  else if (n.icon === 'health') onOpenApp('health');
                  else if (n.icon === 'calendar') onOpenApp('calendar');
                }}
                className="bg-neutral-800/80 hover:bg-neutral-800 backdrop-blur-xl border border-white/10 rounded-2xl p-3.5 shadow-lg active:scale-[0.98] transition-all cursor-pointer group"
              >
                {/* Notification Top bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-md ${getAppBg(n.icon)} flex items-center justify-center shadow-xs`}>
                      {getIcon(n.icon)}
                    </div>
                    <span className="text-xs font-semibold text-neutral-200">{n.app}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-neutral-400">{n.time}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClearNotification(n.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-white p-0.5 rounded-full transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-1.5 pl-7">
                  <h5 className="text-xs font-semibold text-white leading-tight">{n.title}</h5>
                  <p className="text-[11px] text-neutral-300 mt-0.5 line-clamp-2 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Dismiss bottom indicator */}
      <div className="flex flex-col items-center justify-center pb-2 cursor-pointer opacity-75 hover:opacity-100" onClick={onClose}>
        <ChevronUp className="w-5 h-5 text-neutral-400 animate-bounce" />
        <span className="text-[11px] text-neutral-400">Swipe up to dismiss</span>
      </div>
    </div>
  );
};
