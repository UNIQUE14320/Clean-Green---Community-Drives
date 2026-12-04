import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventDrive, RegistrationType, TeamRole } from '../types';
import { X, User, Users, UserPlus, CheckCircle, AlertCircle, ShieldAlert, Trash2, Sprout } from 'lucide-react';

interface RegistrationModalProps {
  event: EventDrive | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  event,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { currentUser, registerForEvent, updateProfile } = useApp();

  const [registrationType, setRegistrationType] = useState<RegistrationType>('solo');
  const [teamRole, setTeamRole] = useState<TeamRole>(event?.type === 'plant' ? 'guardian' : 'cleaner');
  const [duoPartnerName, setDuoPartnerName] = useState('');
  const [groupSize, setGroupSize] = useState(3);
  const [groupTeamName, setGroupTeamName] = useState('');
  const [groupMembersText, setGroupMembersText] = useState('');
  const [userPhone, setUserPhone] = useState(currentUser.phone || '');
  const [consentChecked, setConsentChecked] = useState(currentUser.consentGiven);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen || !event) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!userPhone.trim()) {
      setErrorMessage('Please enter your phone number so your mentor can coordinate the drive.');
      return;
    }

    if (!consentChecked) {
      setErrorMessage('Please tick the consent checkbox to permit your mentor to see your phone number.');
      return;
    }

    // Update profile phone & consent if needed
    if (userPhone !== currentUser.phone || consentChecked !== currentUser.consentGiven) {
      updateProfile(currentUser.name, userPhone, consentChecked);
    }

    let groupCount = 1;
    let groupNames: string[] = [currentUser.name];

    if (registrationType === 'duo') {
      if (!duoPartnerName.trim()) {
        setErrorMessage("Please enter your Duo partner's name.");
        return;
      }
      groupCount = 2;
      groupNames = [currentUser.name, duoPartnerName.trim()];
    } else if (registrationType === 'group') {
      groupCount = Math.max(3, Math.min(10, groupSize));
      const members = groupMembersText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      groupNames = [
        currentUser.name,
        groupTeamName ? `Team: ${groupTeamName}` : '',
        ...members,
      ].filter(Boolean);
    }

    const result = registerForEvent(event.id, registrationType, teamRole, groupCount, groupNames);

    if (result.success) {
      onSuccess(result.message);
      onClose();
    } else {
      setErrorMessage(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="bg-stone-900 text-white p-4 sm:p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
              Community Volunteer Sign-Up
            </span>
            <h2 className="text-base font-bold text-white mt-0.5 truncate max-w-sm">
              {event.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Team Selection: Cleaners vs Guardians */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1.5">
              Choose Your Mission Team
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTeamRole('cleaner')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  teamRole === 'cleaner'
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-2xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-1">
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Cleaners (Attackers)</span>
                </div>
                <p className="text-[10px] text-stone-500 leading-snug">
                  Hands-on garbage segregation, debris removal, and clearing the site.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTeamRole('guardian')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  teamRole === 'guardian'
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-2xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-1">
                  <Sprout className="w-3.5 h-3.5" />
                  <span>Guardians (Defenders)</span>
                </div>
                <p className="text-[10px] text-stone-500 leading-snug">
                  Planting saplings, installing guards, and 30-day tree protection.
                </p>
              </button>
            </div>
          </div>

          {/* Registration Type Selectors */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-2">
              Select Registration Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRegistrationType('solo')}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  registrationType === 'solo'
                    ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <User className="w-4 h-4 text-emerald-700 mb-2" />
                <span className="text-xs font-bold block">Solo</span>
                <span className="text-[10px] text-stone-500">1 Volunteer</span>
              </button>

              <button
                type="button"
                onClick={() => setRegistrationType('duo')}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  registrationType === 'duo'
                    ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Users className="w-4 h-4 text-emerald-700 mb-2" />
                <span className="text-xs font-bold block">Duo</span>
                <span className="text-[10px] text-stone-500">Pair (2 people)</span>
              </button>

              <button
                type="button"
                onClick={() => setRegistrationType('group')}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  registrationType === 'group'
                    ? 'border-emerald-700 bg-emerald-50/80 text-emerald-950 shadow-xs'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <UserPlus className="w-4 h-4 text-emerald-700 mb-2" />
                <span className="text-xs font-bold block">Group</span>
                <span className="text-[10px] text-stone-500">3 to 10 team</span>
              </button>
            </div>
          </div>

          {/* Conditional Duo Fields */}
          {registrationType === 'duo' && (
            <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
              <label className="block text-xs font-medium text-stone-700">
                Partner's Full Name
              </label>
              <input
                type="text"
                required
                value={duoPartnerName}
                onChange={(e) => setDuoPartnerName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
              <p className="text-[11px] text-stone-500">
                You will both be marked on the drive's roster together.
              </p>
            </div>
          )}

          {/* Conditional Group Fields */}
          {registrationType === 'group' && (
            <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    Group / Society Name
                  </label>
                  <input
                    type="text"
                    value={groupTeamName}
                    onChange={(e) => setGroupTeamName(e.target.value)}
                    placeholder="e.g. Daund Youth Eco Club"
                    className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    Total People Count
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={10}
                    value={groupSize}
                    onChange={(e) => setGroupSize(parseInt(e.target.value) || 3)}
                    className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Team Members (One per line)
                </label>
                <textarea
                  rows={2}
                  value={groupMembersText}
                  onChange={(e) => setGroupMembersText(e.target.value)}
                  placeholder="Karan More&#10;Snehal Shinde&#10;Amit Deshmukh"
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>
          )}

          {/* Phone Number Field */}
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Your Mobile Contact Number
            </label>
            <input
              type="tel"
              required
              value={userPhone}
              onChange={(e) => setUserPhone(e.target.value)}
              placeholder="+91 98810 00000"
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono"
            />
          </div>

          {/* Privacy Consent Checkbox */}
          <div className="p-3 bg-emerald-50/70 border border-emerald-200/80 rounded-xl space-y-1.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-emerald-600 border-stone-300 rounded focus:ring-emerald-500"
              />
              <span className="text-xs text-stone-800 leading-snug">
                "I agree to receive event reminders and let my mentor see my phone number."
              </span>
            </label>
            <p className="text-[11px] text-stone-500 pl-6">
              Only Area Mentor {event.mentorName} will be able to contact you regarding event instructions.
            </p>
          </div>

          {/* Safety Reminder Note */}
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-[11px] text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              Attendance requires presence at both START &amp; END checks to receive points and your impact certificate.
            </span>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-sm transition-all active:scale-[0.98]"
            >
              Confirm Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
