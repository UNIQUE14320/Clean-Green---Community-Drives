import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive } from '../types';
import { LeafletMap } from './LeafletMap';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Users,
  ShieldAlert,
  PhoneCall,
  CheckCircle2,
  Trash2,
  Sprout,
  AlertTriangle,
  FileCheck,
  Truck,
  Wrench,
  Layers,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface EventDetailModalProps {
  event: EventDrive | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister: (event: EventDrive) => void;
  onOpenSafety: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  isOpen,
  onClose,
  onOpenRegister,
  onOpenSafety,
}) => {
  const { currentUser, cancelRegistration } = useApp();
  const [sliderPos, setSliderPos] = useState(50); // For before/after slider

  if (!isOpen || !event) return null;

  const isUserRegistered = event.attendees.some(
    (a) => a.userId === currentUser.id && a.status === 'registered'
  );

  const isUserAttended = event.attendees.some(
    (a) => a.userId === currentUser.id && a.status === 'attended'
  );

  const registeredCount = event.attendees
    .filter((a) => a.status === 'registered' || a.status === 'attended')
    .reduce((sum, a) => sum + (a.groupCount || 1), 0);

  const levelInfo = {
    area: { name: 'Area Drive', target: '~15 volunteers', desc: 'Focused cleanup of small society corner or playground.' },
    city: { name: 'City Drive', target: '~30 volunteers', desc: 'Multi-street neighborhood drive across commercial hubs.' },
    heavy_dirt: { name: 'Heavy-Dirt Drive', target: '~50 volunteers', desc: 'Intensive cleared area requiring heavy logistics & municipal coordination.' },
  }[event.eventLevel];

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel your registration?')) {
      cancelRegistration(event.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
              <span className="font-semibold text-emerald-800 uppercase tracking-wider text-[11px] flex items-center gap-1">
                {event.type === 'clean' ? (
                  <>
                    <Trash2 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Cleanup Drive</span>
                  </>
                ) : (
                  <>
                    <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Tree-Planting Drive</span>
                  </>
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span>{event.areaName}, {event.cityName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-700 font-medium">{levelInfo.name}</span>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-stone-900 leading-tight tracking-tight">
              {event.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 p-1 rounded-lg transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-sm text-stone-700">
          {/* Quick Schedule Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs">
            <div>
              <span className="text-stone-400 block text-[10px] uppercase font-semibold">Date &amp; Time</span>
              <span className="font-bold text-stone-900">{event.date}</span>
              <span className="block text-stone-600">{event.startTime} - {event.endTime}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[10px] uppercase font-semibold">Roster Capacity</span>
              <span className="font-bold text-stone-900 font-mono tabular-nums">
                {registeredCount} / {event.capacity} Registered
              </span>
              <span className="block text-stone-500">{levelInfo.target}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-stone-400 block text-[10px] uppercase font-semibold">Area Mentor</span>
              <span className="font-bold text-stone-900">{event.mentorName}</span>
              {isUserRegistered && (
                <a
                  href={`tel:${event.mentorPhone}`}
                  className="inline-flex items-center gap-1 text-[11px] text-emerald-700 hover:underline font-mono"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>{event.mentorPhone}</span>
                </a>
              )}
            </div>
          </div>

          {/* Leaflet Map & Directions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-stone-900">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Exact Location &amp; Pin</span>
              </div>
              <span className="text-stone-500 font-mono text-[11px]">
                {event.latitude.toFixed(4)}, {event.longitude.toFixed(4)}
              </span>
            </div>
            <p className="text-xs text-stone-600 font-medium">
              {event.specificSpot}
            </p>
            <LeafletMap
              latitude={event.latitude}
              longitude={event.longitude}
              spotName={event.specificSpot}
              className="h-56 sm:h-64 w-full rounded-xl border border-stone-200"
              showGoogleMapsButton={true}
            />
          </div>

          {/* Before & After Proof Photo (If Completed/Approved) */}
          {event.beforePhotoUrl && event.afterPhotoUrl && (
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                    Site Transformation Proof (Before &amp; After)
                  </h4>
                </div>
                {event.wasteCollectedKg ? (
                  <span className="text-xs font-mono font-bold text-emerald-800 tabular-nums">
                    {event.wasteCollectedKg} kg Waste Cleared
                  </span>
                ) : null}
              </div>

              {/* Side-by-side or Interactive Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-stone-600 block">
                    Before Drive:
                  </span>
                  <div className="aspect-4/3 rounded-lg overflow-hidden bg-stone-200 border border-stone-300">
                    <img
                      src={event.beforePhotoUrl}
                      alt="Before cleanup"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-emerald-800 block">
                    After Drive &amp; Planting:
                  </span>
                  <div className="aspect-4/3 rounded-lg overflow-hidden bg-stone-200 border border-emerald-300">
                    <img
                      src={event.afterPhotoUrl}
                      alt="After restoration"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cleaning Method & Step-by-Step Instructions */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>How We Are Cleaning &amp; Method Instructions</span>
            </h4>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 leading-relaxed">
              {event.methodInstructions}
            </div>
          </div>

          {/* Supplies and Accessories Checklist */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-emerald-700" />
              <span>Required Supplies &amp; Accessories Kit</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {event.suppliesRequired.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-white border border-stone-200 flex items-center gap-2 text-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="text-stone-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disposal Plan & Permission Note */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-stone-600" />
                <span>Garbage Disposal Plan</span>
              </span>
              <p className="text-xs text-stone-700 leading-relaxed">
                {event.disposalPlan}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider flex items-center gap-1">
                <FileCheck className="w-3.5 h-3.5 text-stone-600" />
                <span>Society / Authority Permission</span>
              </span>
              <p className="text-xs text-stone-700 leading-relaxed">
                {event.permissionNote}
              </p>
            </div>
          </div>

          {/* Safety Warning Card */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 leading-relaxed">
                <strong>Mandatory Safety Rules:</strong> Always wear heavy-duty gloves. Never touch sharp, medical, or hazardous items. Report immediately to Mentor {event.mentorName}.
              </div>
            </div>
            <button
              onClick={onOpenSafety}
              className="text-xs font-semibold text-amber-800 hover:text-amber-950 underline whitespace-nowrap shrink-0"
            >
              Full Rules
            </button>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <div className="text-xs text-stone-500">
            {isUserRegistered ? (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>You are registered for this drive</span>
              </span>
            ) : isUserAttended ? (
              <span className="text-emerald-800 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Attendance Verified</span>
              </span>
            ) : (
              <span>
                {Math.max(0, event.capacity - registeredCount)} spots open
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isUserRegistered ? (
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-xl transition-all"
              >
                Cancel Registration
              </button>
            ) : event.status === 'upcoming' ? (
              <button
                onClick={() => {
                  onClose();
                  onOpenRegister(event);
                }}
                className="px-5 py-2.5 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center gap-1.5"
              >
                <span>Register for Drive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
