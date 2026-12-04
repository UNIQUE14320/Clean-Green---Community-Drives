import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive } from '../types';
import { EventCard } from './EventCard';
import { CalendarCheck, Award, Sprout, Trash2, AlertTriangle, ArrowRight } from 'lucide-react';

interface MyActivityViewProps {
  onSelectEvent: (event: EventDrive) => void;
  onOpenAttendance?: (event: EventDrive) => void;
}

export const MyActivityView: React.FC<MyActivityViewProps> = ({
  onSelectEvent,
  onOpenAttendance,
}) => {
  const { currentUser, events } = useApp();
  const [filterState, setFilterState] = useState<'upcoming' | 'attended'>('upcoming');

  // Drives the user is registered for
  const userRegisteredEvents = events.filter((e) =>
    e.attendees.some((a) => a.userId === currentUser.id && a.status === 'registered')
  );

  // Drives the user attended
  const userAttendedEvents = events.filter((e) =>
    e.attendees.some((a) => a.userId === currentUser.id && a.status === 'attended')
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Profile Activity Summary */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-emerald-800 text-white flex items-center justify-center font-bold text-base shrink-0">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                currentUser.name.charAt(0)
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-stone-900">{currentUser.name}</h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {currentUser.level} Volunteer
                </span>
              </div>
              <span className="text-xs text-stone-500 block mt-0.5">
                {currentUser.email} · {currentUser.phone || 'Phone not set'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-center min-w-[70px]">
              <span className="text-[10px] text-stone-400 font-bold uppercase block">Points</span>
              <span className="text-base font-bold font-mono text-emerald-800 tabular-nums">
                {currentUser.points}
              </span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-center min-w-[70px]">
              <span className="text-[10px] text-stone-400 font-bold uppercase block">Drives</span>
              <span className="text-base font-bold font-mono text-stone-900 tabular-nums">
                {currentUser.completedDrivesCount}
              </span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-center min-w-[70px]">
              <span className="text-[10px] text-stone-400 font-bold uppercase block">Trees</span>
              <span className="text-base font-bold font-mono text-emerald-700 tabular-nums">
                {currentUser.treesPlantedCount}
              </span>
            </div>
          </div>
        </div>

        {/* Flagged No-Show Warning notice if applicable */}
        {currentUser.isFlaggedNoShow && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Attendance Notice:</strong> You have {currentUser.noShowCount} recorded no-shows. Please remember to cancel your registration at least 12 hours in advance if you cannot attend, so other eager volunteers can take the spot!
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
        <button
          onClick={() => setFilterState('upcoming')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            filterState === 'upcoming'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 bg-stone-100'
          }`}
        >
          Registered Upcoming Drives ({userRegisteredEvents.length})
        </button>
        <button
          onClick={() => setFilterState('attended')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            filterState === 'attended'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 bg-stone-100'
          }`}
        >
          Past Attended Drives ({userAttendedEvents.length})
        </button>
      </div>

      {/* Events List */}
      {filterState === 'upcoming' && (
        <div className="space-y-4">
          {userRegisteredEvents.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-stone-200 text-xs text-stone-500">
              You haven't registered for any upcoming drives yet. Check the Drives tab to join a neighborhood cleanup or tree-planting drive!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userRegisteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onSelect={onSelectEvent}
                  onOpenAttendance={onOpenAttendance}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {filterState === 'attended' && (
        <div className="space-y-4">
          {userAttendedEvents.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-stone-200 text-xs text-stone-500">
              No completed drives yet. Your attended drives with verified photos and points will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userAttendedEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onSelect={onSelectEvent}
                  onOpenAttendance={onOpenAttendance}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
