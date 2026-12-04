import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive } from '../types';
import {
  UserCheck,
  Plus,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Camera,
  MessageSquare,
  Sprout,
  Trash2,
  Users,
  CheckCircle2,
  Mail,
  Send,
  Wrench,
  AlertTriangle,
} from 'lucide-react';

interface MentorDeskProps {
  onOpenCreateEvent: (initialType?: 'clean' | 'plant', linkedCleanId?: string) => void;
  onOpenAttendance: (event: EventDrive) => void;
  onSelectEvent: (event: EventDrive) => void;
}

export const MentorDesk: React.FC<MentorDeskProps> = ({
  onOpenCreateEvent,
  onOpenAttendance,
  onSelectEvent,
}) => {
  const {
    currentUser,
    events,
    activeAreas,
    suggestLinkedPlantDrive,
  } = useApp();

  const [activeAreaTab, setActiveAreaTab] = useState<'drives' | 'hotspots' | 'email_preview'>('drives');
  const [selectedEventForEmail, setSelectedEventForEmail] = useState<EventDrive | null>(null);

  // Mentor's assigned area
  const assignedArea = activeAreas.find((a) => a.id === currentUser.assignedAreaId) || activeAreas[0];

  // Events in mentor's area
  const mentorAreaEvents = events.filter(
    (e) => e.areaId === assignedArea?.id || e.mentorId === currentUser.id
  );

  const cleanDrivesCompleted = mentorAreaEvents.filter(
    (e) => e.type === 'clean' && (e.status === 'completed' || e.status === 'approved')
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Mentor Area Header Banner */}
      <div className="bg-stone-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm border border-stone-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <UserCheck className="w-4 h-4" />
              <span>OFFICIAL AREA MENTOR CONSOLE</span>
              <span>·</span>
              <span>{assignedArea?.name || 'Local Area'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Mentor Desk · {currentUser.name}
            </h2>
            <p className="text-xs text-stone-300">
              Managing neighborhood garbage spots, volunteer rosters, two-stage attendance, and proof verification.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenCreateEvent('clean')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>Create Cleanup Drive</span>
            </button>
            <button
              onClick={() => onOpenCreateEvent('plant')}
              className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-emerald-300 border border-stone-700 text-xs font-semibold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              <Sprout className="w-4 h-4" />
              <span>Planting Drive</span>
            </button>
          </div>
        </div>

        {/* Area Hotspots and Kit Overview Strip */}
        {assignedArea && (
          <div className="mt-5 pt-4 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                Area Garbage Hotspots Known to You
              </span>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {assignedArea.garbageHotspots.map((spot, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-stone-900 text-stone-300 border border-stone-700 text-[11px]"
                  >
                    📍 {spot}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-stone-800/80 border border-stone-700/80 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                Common Supplies &amp; Accessories Needed
              </span>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {assignedArea.commonSuppliesNeeded.map((kit, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-stone-900 text-stone-300 border border-stone-700 text-[11px]"
                  >
                    🛡️ {kit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mentor Checklist for Tree Planting */}
        <div className="mt-4 p-4 rounded-xl bg-emerald-950/90 border border-emerald-800 text-xs text-stone-300 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <Sprout className="w-4 h-4" />
            <span>Mentor Checklist for Afforestation Drives</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-[11px] pt-1">
            <div className="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <span className="font-bold text-white block">1. Sapling Source</span>
              <span className="text-stone-400">Forest Dept, Municipal Corp, or NGO</span>
            </div>
            <div className="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <span className="font-bold text-white block">2. Native Species</span>
              <span className="text-stone-400">Neem, Karanj, Peepal, Gulmohar</span>
            </div>
            <div className="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <span className="font-bold text-white block">3. Digging Consent</span>
              <span className="text-stone-400">Society / Municipal Ward NOC</span>
            </div>
            <div className="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <span className="font-bold text-white block">4. Digging Tools</span>
              <span className="text-stone-400">Spades, hoes, soil vermicompost</span>
            </div>
            <div className="p-2 rounded-lg bg-stone-900/90 border border-stone-800">
              <span className="font-bold text-white block">5. Tree Guards</span>
              <span className="text-stone-400">Bamboo/metal guards against cattle</span>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Follow-up Tree Planting Opportunities */}
      {cleanDrivesCompleted.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-700" />
              <h3 className="text-sm font-bold text-emerald-950">
                Suggested Tree-Planting Follow-Ups (Post-Cleanup)
              </h3>
            </div>
            <span className="text-xs text-emerald-700 font-medium">
              Keep the cleaned spots permanently trash-free
            </span>
          </div>

          <p className="text-xs text-emerald-900 leading-relaxed">
            The Clean &amp; Green system automatically links a tree-planting drive 2-3 days after an approved cleanup so the community preserves the cleaned spot with living green trees.
          </p>

          <div className="space-y-2">
            {cleanDrivesCompleted.map((cleanEvent) => {
              // Check if already linked
              const hasPlantLinked = events.some((e) => e.linkedEventId === cleanEvent.id);
              return (
                <div
                  key={cleanEvent.id}
                  className="p-3 bg-white border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-stone-900 block">
                      {cleanEvent.title}
                    </span>
                    <span className="text-stone-500 text-[11px]">
                      Spot: {cleanEvent.specificSpot} · Suggested planting: {cleanEvent.suggestedPlantDate || '2-3 days post clean'}
                    </span>
                  </div>

                  <div>
                    {hasPlantLinked ? (
                      <span className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Planting Drive Scheduled</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          const newPlant = suggestLinkedPlantDrive(cleanEvent.id);
                          if (newPlant) {
                            alert(`Afforestation Drive scheduled for ${newPlant.date} at ${newPlant.specificSpot}!`);
                          }
                        }}
                        className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg shadow-xs transition-all flex items-center gap-1.5"
                      >
                        <Sprout className="w-3.5 h-3.5" />
                        <span>Schedule Linked Planting Drive</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-stone-200 bg-white rounded-t-2xl px-4 pt-2 gap-2">
        <button
          onClick={() => setActiveAreaTab('drives')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all ${
            activeAreaTab === 'drives'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          Area Drives &amp; Rosters ({mentorAreaEvents.length})
        </button>

        <button
          onClick={() => setActiveAreaTab('email_preview')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            activeAreaTab === 'email_preview'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Automated 24h Email Reminders</span>
        </button>
      </div>

      {/* Tab 1: Drives */}
      {activeAreaTab === 'drives' && (
        <div className="space-y-3">
          {mentorAreaEvents.map((event) => {
            const registeredCount = event.attendees
              .filter((a) => a.status === 'registered' || a.status === 'attended')
              .reduce((sum, a) => sum + (a.groupCount || 1), 0);

            const attendedCount = event.attendees.filter(
              (a) => a.checkInStart && a.checkInEnd
            ).length;

            return (
              <div
                key={event.id}
                className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-stone-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-emerald-800 uppercase tracking-wider text-[11px]">
                      {event.type === 'clean' ? 'Cleanup' : 'Afforestation'}
                    </span>
                    <span>·</span>
                    <span>{event.date}</span>
                    <span>·</span>
                    <span>{event.startTime}</span>
                    {event.status === 'approved' && (
                      <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.2 rounded text-[10px]">
                        COMPLETED &amp; CERTIFIED
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-stone-900">
                    {event.title}
                  </h3>

                  <div className="flex items-center gap-1 text-xs text-stone-600">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <span className="truncate">{event.specificSpot}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-stone-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-stone-400" />
                      <span>{registeredCount} Registered / {event.capacity} Max</span>
                    </span>
                    <span>·</span>
                    <span>{attendedCount} Checked In</span>
                  </div>
                </div>

                {/* Mentor Quick Actions */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                  <button
                    onClick={() => onSelectEvent(event)}
                    className="px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-stone-300 rounded-xl transition-all"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => onOpenAttendance(event)}
                    className="px-4 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-xs transition-all flex items-center gap-1.5 active:scale-[0.98]"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Attendance &amp; Proof</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Automated Email Preview */}
      {activeAreaTab === 'email_preview' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-stone-900">
              Scheduled Email Job Simulation (Resend / Brevo Free Tier)
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Free cron scheduler (pg_cron / GitHub Actions) sends this exact email 1 day before the drive to all registered volunteers.
            </p>
          </div>

          <div className="max-w-xl mx-auto border border-stone-200 rounded-2xl overflow-hidden shadow-sm bg-stone-50">
            <div className="bg-emerald-800 text-white p-4 text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300">
                Clean &amp; Green · Neighborhood Drive Reminder
              </span>
              <h4 className="text-base font-bold mt-1">
                Tomorrow Morning: Community Drive Reminder
              </h4>
            </div>

            <div className="p-5 space-y-3 text-xs text-stone-700 bg-white">
              <p>
                Hello <strong>Shubham Gawade</strong>,
              </p>
              <p>
                This is your reminder that your registered community drive is taking place tomorrow morning:
              </p>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1 font-sans">
                <div className="font-bold text-stone-900 text-sm">
                  Sunday Mega Cleanup: Railway East Gate Corner
                </div>
                <div className="text-stone-600">
                  <strong>Date &amp; Time:</strong> Sunday at 07:30 AM
                </div>
                <div className="text-stone-600">
                  <strong>Spot Location:</strong> Railway East Gate &amp; Goods Yard Corner, Station Road, Daund
                </div>
                <div className="text-stone-600">
                  <strong>Kit to bring:</strong> Gloves, water bottle, comfortable closed footwear.
                </div>
                <div className="text-stone-600">
                  <strong>Area Mentor:</strong> Rajesh Jadhav (+91 98220 12345)
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                <strong>Safety Notice:</strong> Wear heavy-duty gloves. Never touch sharp, medical, or chemical waste. Full points &amp; Certificate of Impact awarded upon completion of both START &amp; END attendance checks.
              </div>

              <p className="text-[11px] text-stone-500 pt-2">
                Clean &amp; Green Initiative · Automated Civic Dispatch
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
