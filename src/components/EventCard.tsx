import React from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive } from '../types';
import { Calendar, Clock, MapPin, Users, CheckCircle2, UserCheck, ArrowRight, Sprout, Trash2 } from 'lucide-react';

interface EventCardProps {
  event: EventDrive;
  onSelect: (event: EventDrive) => void;
  onOpenAttendance?: (event: EventDrive) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onSelect,
  onOpenAttendance,
}) => {
  const { currentUser } = useApp();

  const isUserRegistered = event.attendees.some(
    (a) => a.userId === currentUser.id && a.status === 'registered'
  );

  const isUserAttended = event.attendees.some(
    (a) => a.userId === currentUser.id && a.status === 'attended'
  );

  const registeredVolunteersCount = event.attendees
    .filter((a) => a.status === 'registered' || a.status === 'attended')
    .reduce((sum, a) => sum + (a.groupCount || 1), 0);

  const isMentorOfEvent = currentUser.id === event.mentorId;

  const levelLabels = {
    area: 'Area Drive (15 People)',
    city: 'City Drive (30 People)',
    heavy_dirt: 'Heavy-Dirt Drive (50 People)',
  };

  return (
    <div className="bg-white rounded-2xl border border-[#e8e4dc] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_24px_rgba(21,128,61,0.08)] hover:border-emerald-300 transition-all flex flex-col justify-between overflow-hidden group">
      <div className="p-5 sm:p-6">
        {/* Unboxed Header Metadata with bullet separators (Zero-Pill discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-emerald-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              {event.type === 'clean' ? (
                <>
                  <Trash2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Cleanup Drive</span>
                </>
              ) : (
                <>
                  <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Tree-Planting</span>
                </>
              )}
            </span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className="text-stone-600 font-medium">{event.areaName}</span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className="text-stone-500">{levelLabels[event.eventLevel]}</span>
          </div>

          {event.status === 'approved' && (
            <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Drive Completed</span>
            </span>
          )}
        </div>

        {/* Title in font-display */}
        <h3 className="font-heading text-lg sm:text-xl font-bold text-stone-900 group-hover:text-emerald-800 transition-colors leading-snug">
          {event.title}
        </h3>

        {/* Spot Location */}
        <div className="flex items-start gap-2 mt-2.5 text-xs text-stone-600">
          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <span className="line-clamp-1">{event.specificSpot}</span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-4 mt-3 text-xs text-stone-600 font-medium">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-mono">{event.date}</span>
          </div>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span className="font-mono">{event.startTime} - {event.endTime}</span>
          </div>
        </div>

        {/* Linked Event Kicker if applicable */}
        {event.linkedEventId && (
          <div className="mt-3.5 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-xs text-emerald-900 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="leading-tight">
              Follow-up afforestation drive to preserve recently cleaned site!
            </span>
          </div>
        )}

        {/* Supplies Brief */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5 text-[11px] text-stone-500">
          <span className="font-semibold text-stone-700">Supplies:</span>
          {event.suppliesRequired.slice(0, 3).map((supply, i) => (
            <span key={i} className="text-stone-600">
              {supply}{i < 2 && i < event.suppliesRequired.length - 1 ? ',' : ''}
            </span>
          ))}
          {event.suppliesRequired.length > 3 && (
            <span className="text-stone-400">+{event.suppliesRequired.length - 3} more</span>
          )}
        </div>
      </div>

      {/* Footer Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-stone-50/80 border-t border-stone-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-stone-600">
          <Users className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-mono tabular-nums font-semibold text-stone-800">
            {registeredVolunteersCount}/{event.capacity}
          </span>
          <span className="text-stone-500">volunteers</span>
        </div>

        <div className="flex items-center gap-2">
          {isMentorOfEvent && onOpenAttendance && event.status !== 'approved' && (
            <button
              onClick={() => onOpenAttendance(event)}
              className="min-h-[36px] px-3.5 py-1.5 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg shadow-2xs transition-all flex items-center gap-1.5 active:scale-[0.98]"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Mark Attendance</span>
            </button>
          )}

          {isUserRegistered && (
            <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1 mr-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Registered</span>
            </span>
          )}

          {isUserAttended && (
            <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1 mr-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Attended</span>
            </span>
          )}

          <button
            onClick={() => onSelect(event)}
            className="min-h-[36px] px-3.5 py-1.5 text-xs font-semibold text-stone-800 hover:text-stone-950 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg shadow-2xs transition-all flex items-center gap-1 active:scale-[0.98]"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3 text-stone-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
