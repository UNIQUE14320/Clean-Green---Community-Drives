import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Calendar, MapPin, ArrowRight, Phone } from 'lucide-react';
import { EventDrive } from '../types';

interface UpcomingBannerProps {
  onSelectEvent: (event: EventDrive) => void;
}

export const UpcomingBanner: React.FC<UpcomingBannerProps> = ({ onSelectEvent }) => {
  const { userUpcomingDrives, currentUser } = useApp();

  if (userUpcomingDrives.length === 0) return null;

  const nextDrive = userUpcomingDrives[0];

  return (
    <div className="bg-emerald-900 text-emerald-50 border-b border-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-800/80 flex items-center justify-center shrink-0 text-emerald-300">
              <Bell className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
                <span>UPCOMING COMMUNITY DRIVE</span>
                <span>·</span>
                <span>{nextDrive.date}</span>
                <span>·</span>
                <span>{nextDrive.startTime}</span>
              </div>
              <p className="text-sm font-medium text-white truncate max-w-xl">
                {nextDrive.title} ({nextDrive.specificSpot})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {currentUser.consentGiven && nextDrive.mentorPhone && (
              <a
                href={`tel:${nextDrive.mentorPhone}`}
                className="inline-flex items-center gap-1.5 text-xs text-emerald-200 hover:text-white px-2.5 py-1.5 rounded-md hover:bg-emerald-800/50 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mentor: {nextDrive.mentorName}</span>
              </a>
            )}
            <button
              onClick={() => onSelectEvent(nextDrive)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-3.5 py-1.5 rounded-lg shadow-sm transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <span>View Details &amp; Kit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
