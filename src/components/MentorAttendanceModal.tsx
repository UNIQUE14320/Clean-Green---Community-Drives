import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive, Attendee, RegistrationType } from '../types';
import { compressImageFile } from '../utils/imageCompression';
import {
  X,
  UserCheck,
  UserX,
  UserPlus,
  Send,
  Copy,
  Check,
  Upload,
  Camera,
  AlertTriangle,
  Sparkles,
  Phone,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Sprout,
  Users,
} from 'lucide-react';

interface MentorAttendanceModalProps {
  event: EventDrive | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccessMessage: (msg: string) => void;
}

export const MentorAttendanceModal: React.FC<MentorAttendanceModalProps> = ({
  event,
  isOpen,
  onClose,
  onSuccessMessage,
}) => {
  const { updateAttendance, addWalkInAttendee, submitEventProof } = useApp();

  const [activeTab, setActiveTab] = useState<'attendance' | 'proof' | 'reminders'>('attendance');
  const [attendeesList, setAttendeesList] = useState<Attendee[]>(() => event?.attendees || []);

  // Walk-in form states
  const [showWalkInForm, setShowWalkInForm] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInType, setWalkInType] = useState<RegistrationType>('solo');

  // Proof Photos states
  const [beforePhoto, setBeforePhoto] = useState<string>(event?.beforePhotoUrl || '');
  const [afterPhoto, setAfterPhoto] = useState<string>(event?.afterPhotoUrl || '');
  const [wasteKg, setWasteKg] = useState<number>(event?.wasteCollectedKg || 120);
  const [treesCount, setTreesCount] = useState<number>(event?.saplingsPlantedCount || (event?.type === 'plant' ? 15 : 0));
  const [isCompressing, setIsCompressing] = useState(false);

  // Copy status
  const [copiedGroupMessage, setCopiedGroupMessage] = useState(false);

  if (!isOpen || !event) return null;

  // Toggle START check
  const toggleStartCheck = (attId: string) => {
    const updated = attendeesList.map((a) =>
      a.id === attId ? { ...a, checkInStart: !a.checkInStart } : a
    );
    setAttendeesList(updated);
    updateAttendance(event.id, updated);
  };

  // Toggle END check
  const toggleEndCheck = (attId: string) => {
    const updated = attendeesList.map((a) =>
      a.id === attId ? { ...a, checkInEnd: !a.checkInEnd } : a
    );
    setAttendeesList(updated);
    updateAttendance(event.id, updated);
  };

  // Toggle Supplies Brought Bonus
  const toggleSuppliesBonus = (attId: string) => {
    const updated = attendeesList.map((a) =>
      a.id === attId ? { ...a, suppliesBroughtBonus: !a.suppliesBroughtBonus } : a
    );
    setAttendeesList(updated);
    updateAttendance(event.id, updated);
  };

  // Add Walk-in
  const handleAddWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInName.trim()) return;
    addWalkInAttendee(event.id, walkInName.trim(), walkInPhone.trim(), walkInType);
    setWalkInName('');
    setWalkInPhone('');
    setShowWalkInForm(false);
    onSuccessMessage(`Walk-in volunteer ${walkInName} added and checked in.`);
  };

  // Handle Photo File selection with client-side compression
  const handlePhotoSelect = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'before' | 'after'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsCompressing(true);
      const compressedDataUrl = await compressImageFile(file, 1280, 960, 0.75);
      if (target === 'before') {
        setBeforePhoto(compressedDataUrl);
      } else {
        setAfterPhoto(compressedDataUrl);
      }
    } catch (err) {
      console.error('Image compression error:', err);
    } finally {
      setIsCompressing(false);
    }
  };

  // Generate WhatsApp reminder link
  const createWhatsAppLink = (volunteer: Attendee) => {
    const cleanPhone = volunteer.userPhone.replace(/[^\d+]/g, '');
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${event.latitude},${event.longitude}`;
    const suppliesText = event.suppliesRequired.slice(0, 3).join(', ');

    const msg = `Hi ${volunteer.userName}, reminder: Clean & Green drive "${event.title}" is tomorrow at ${event.startTime} at ${event.specificSpot} (${mapUrl}). Please bring ${suppliesText}. Your mentor is ${event.mentorName}, ${event.mentorPhone}. See you there!`;

    return `https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(msg)}`;
  };

  // Copy Group Broadcast Message
  const handleCopyGroupMessage = () => {
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${event.latitude},${event.longitude}`;
    const suppliesText = event.suppliesRequired.join(', ');

    const msg = `🌿 Clean & Green Drive Reminder 🌿\n\nEvent: ${event.title}\nDate: ${event.date} at ${event.startTime}\nSpot: ${event.specificSpot}\nMap Link: ${mapUrl}\nKit/Supplies: ${suppliesText}\nDisposal: ${event.disposalPlan}\nArea Mentor: ${event.mentorName} (${event.mentorPhone})\n\nSafety Rule: Wear heavy-duty gloves. Never touch sharp or medical waste.\nSee everyone tomorrow morning!`;

    navigator.clipboard.writeText(msg);
    setCopiedGroupMessage(true);
    setTimeout(() => setCopiedGroupMessage(false), 2000);
  };

  // Submit Proof and Finalize Attendance
  const handleFinalSubmit = () => {
    if (!beforePhoto || !afterPhoto) {
      alert('Please upload both Before and After photos to verify the drive.');
      return;
    }

    submitEventProof(event.id, beforePhoto, afterPhoto, wasteKg, treesCount);
    onSuccessMessage(`Event completed! Points and Certificates are released to verified attendees.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-emerald-950 bg-[#0c2217] text-white flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-0.5">
              <span>Area Mentor Console</span>
              <span>·</span>
              <span>{event.areaName}</span>
            </div>
            <h2 className="font-heading text-base sm:text-lg font-bold text-white truncate max-w-md">
              Attendance &amp; Verification: {event.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1.5 rounded-lg transition-colors hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50 p-1.5 gap-1">
          <button
            onClick={() => setActiveTab('attendance')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'attendance'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <UserCheck className="w-4 h-4 text-emerald-700" />
            <span>Two-Stage Attendance ({attendeesList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('proof')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'proof'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-700" />
            <span>Before &amp; After Proof</span>
          </button>

          <button
            onClick={() => setActiveTab('reminders')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'reminders'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-emerald-700" />
            <span>WhatsApp Reminders</span>
          </button>
        </div>

        {/* Tab 1: Attendance */}
        {activeTab === 'attendance' && (
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4 max-h-[70vh]">
            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-3 text-xs">
              <div className="text-emerald-900">
                <span className="font-bold">Strict Two-Stage Verification:</span> Full points &amp; certificates are awarded <em>only</em> if the volunteer is verified at <strong>both START and END checks</strong>.
              </div>
              <button
                onClick={() => setShowWalkInForm(!showWalkInForm)}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-semibold shrink-0 flex items-center gap-1 shadow-xs"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>+ Walk-In</span>
              </button>
            </div>

            {/* Walk-in Form Collapse */}
            {showWalkInForm && (
              <form onSubmit={handleAddWalkIn} className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl space-y-3">
                <span className="text-xs font-bold text-stone-900 block">
                  Add Unregistered Volunteer on the Spot
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    value={walkInName}
                    onChange={(e) => setWalkInName(e.target.value)}
                    placeholder="Volunteer Full Name"
                    className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                  <input
                    type="tel"
                    value={walkInPhone}
                    onChange={(e) => setWalkInPhone(e.target.value)}
                    placeholder="Phone number"
                    className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 font-mono"
                  />
                  <select
                    value={walkInType}
                    onChange={(e) => setWalkInType(e.target.value as RegistrationType)}
                    className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                  >
                    <option value="solo">Solo (1 Person)</option>
                    <option value="duo">Duo (2 People)</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowWalkInForm(false)}
                    className="px-3 py-1 text-xs text-stone-600 hover:text-stone-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-xs"
                  >
                    Save &amp; Check-In Walk-In
                  </button>
                </div>
              </form>
            )}

            {/* Roster Table */}
            <div className="space-y-2">
              {attendeesList.length === 0 ? (
                <div className="p-8 text-center bg-stone-50 rounded-xl border border-stone-200 text-stone-500 text-xs">
                  No volunteers registered yet. Add walk-ins or wait for volunteer signups.
                </div>
              ) : (
                attendeesList.map((att) => {
                  const isEligibleFull = att.checkInStart && att.checkInEnd;
                  return (
                    <div
                      key={att.id}
                      className="p-3 bg-white border border-stone-200 rounded-xl hover:border-stone-300 transition-all space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-900">
                              {att.userName}
                            </span>
                            <span className="text-[10px] uppercase font-semibold text-stone-500 bg-stone-100 px-1.5 py-0.2 rounded">
                              {att.registrationType} {att.groupCount > 1 ? `(${att.groupCount})` : ''}
                            </span>
                            {att.isWalkIn && (
                              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded">
                                Walk-in
                              </span>
                            )}
                            {/* Frequent No-Show Warning */}
                            {att.userNoShowCount >= 2 && (
                              <span className="text-[10px] font-semibold text-amber-900 bg-amber-100 border border-amber-300 px-1.5 py-0.2 rounded flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3 text-amber-700" />
                                <span>No-Show Risk ({att.userNoShowCount})</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                            <span className="font-mono">{att.userPhone}</span>
                            <span>·</span>
                            <span>Registered {att.registeredAt.slice(0, 10)}</span>
                          </div>
                        </div>

                        {/* Status preview */}
                        <div className="flex items-center gap-1 text-xs">
                          {isEligibleFull ? (
                            <span className="text-emerald-700 font-bold text-[11px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Full Points (50 pts)</span>
                            </span>
                          ) : att.checkInStart || att.checkInEnd ? (
                            <span className="text-amber-700 font-semibold text-[11px] bg-amber-50 px-2 py-0.5 rounded">
                              Partial (Needs both checks)
                            </span>
                          ) : (
                            <span className="text-stone-400 text-[11px]">
                              Not Checked In
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Check-in toggles */}
                      <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-3">
                          {/* START Check */}
                          <button
                            type="button"
                            onClick={() => toggleStartCheck(att.id)}
                            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 text-xs transition-all ${
                              att.checkInStart
                                ? 'bg-emerald-700 text-white shadow-xs'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>1. START Check ({event.startTime})</span>
                          </button>

                          {/* END Check */}
                          <button
                            type="button"
                            onClick={() => toggleEndCheck(att.id)}
                            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 text-xs transition-all ${
                              att.checkInEnd
                                ? 'bg-emerald-700 text-white shadow-xs'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>2. END Check ({event.endTime})</span>
                          </button>
                        </div>

                        {/* Supplies Brought Bonus */}
                        <label className="flex items-center gap-1.5 cursor-pointer text-stone-600 text-[11px]">
                          <input
                            type="checkbox"
                            checked={att.suppliesBroughtBonus}
                            onChange={() => toggleSuppliesBonus(att.id)}
                            className="w-3.5 h-3.5 text-emerald-600 rounded"
                          />
                          <span>Brought Personal Kit (+15 pts)</span>
                        </label>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Before/After Proof */}
        {activeTab === 'proof' && (
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4 max-h-[70vh]">
            <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-600">
              Photos are <strong>automatically compressed in-browser</strong> before uploading to conserve bandwidth and avoid cloud fees.
            </div>

            {isCompressing && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold text-center animate-pulse">
                Optimizing and compressing high-res photo in-browser...
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Before Photo */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-900">
                  1. Before Drive Photo (Dirty / Overgrown Spot)
                </label>
                <div className="aspect-4/3 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 overflow-hidden relative flex flex-col items-center justify-center">
                  {beforePhoto ? (
                    <img
                      src={beforePhoto}
                      alt="Before drive"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-4 text-center">
                      <Camera className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                      <span className="text-xs text-stone-500 block">Take or Pick Before Photo</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoSelect(e, 'before')}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                {beforePhoto && (
                  <button
                    type="button"
                    onClick={() => setBeforePhoto('')}
                    className="text-[11px] text-rose-600 hover:underline"
                  >
                    Change photo
                  </button>
                )}
              </div>

              {/* After Photo */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-900">
                  2. After Drive Photo (Clean Spot / Newly Planted)
                </label>
                <div className="aspect-4/3 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 overflow-hidden relative flex flex-col items-center justify-center">
                  {afterPhoto ? (
                    <img
                      src={afterPhoto}
                      alt="After drive"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-4 text-center">
                      <Camera className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                      <span className="text-xs text-stone-500 block">Take or Pick After Photo</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoSelect(e, 'after')}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                {afterPhoto && (
                  <button
                    type="button"
                    onClick={() => setAfterPhoto('')}
                    className="text-[11px] text-rose-600 hover:underline"
                  >
                    Change photo
                  </button>
                )}
              </div>
            </div>

            {/* Impact Metrics Inputs */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Total Garbage Cleared (Kg)
                </label>
                <input
                  type="number"
                  min={1}
                  value={wasteKg}
                  onChange={(e) => setWasteKg(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Saplings Planted Count
                </label>
                <input
                  type="number"
                  min={0}
                  value={treesCount}
                  onChange={(e) => setTreesCount(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600 font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Reminders */}
        {activeTab === 'reminders' && (
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4 max-h-[70vh]">
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                  Copy Group Announcement Message
                </span>
                <button
                  onClick={handleCopyGroupMessage}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  {copiedGroupMessage ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Group Reminder</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Click above to copy the formatted event reminder into your society WhatsApp group or neighborhood community chat.
              </p>
            </div>

            {/* Individual WhatsApp Button List */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-stone-900 block">
                1-Click Personal WhatsApp Reminder (wa.me)
              </span>
              <p className="text-xs text-stone-500">
                Opens directly in WhatsApp with a pre-filled personalized message. Tapping send takes 1 second and costs 0 rupees.
              </p>

              {attendeesList.map((att) => {
                const waLink = createWhatsAppLink(att);
                return (
                  <div
                    key={att.id}
                    className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-stone-900 block">{att.userName}</span>
                      <span className="font-mono text-stone-500 text-[11px]">{att.userPhone}</span>
                    </div>

                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-xs flex items-center gap-1.5 transition-all"
                    >
                      <Send className="w-3 h-3" />
                      <span>Send WA Reminder</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors"
          >
            Close
          </button>

          {activeTab === 'proof' ? (
            <button
              onClick={handleFinalSubmit}
              className="px-5 py-2.5 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Proof &amp; Release Certificates</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('proof')}
              className="px-5 py-2.5 text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-white rounded-xl shadow-sm transition-all"
            >
              Next: Upload Proof Photos →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
