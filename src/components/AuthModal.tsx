import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, User, Phone, CheckSquare, ShieldCheck, Mail, LogIn, Sparkles } from 'lucide-react';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, users, loginAsUser, simulateGoogleSignIn, updateProfile } = useApp();

  const [activeView, setActiveView] = useState<'profile' | 'google_login' | 'role_switch'>('profile');
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  
  // Profile edit fields
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [consentGiven, setConsentGiven] = useState(currentUser.consentGiven);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(name, phone, consentGiven);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 900);
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail.trim()) return;
    simulateGoogleSignIn(googleEmail.trim(), googleName.trim() || 'Community Volunteer');
    setActiveView('profile');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="bg-stone-900 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-sm">
              G
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Community Identity &amp; Roles</h2>
              <p className="text-[11px] text-stone-300">Clean &amp; Green Account</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50 p-1 gap-1">
          <button
            onClick={() => setActiveView('profile')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeView === 'profile'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            My Profile
          </button>
          <button
            onClick={() => setActiveView('role_switch')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeView === 'role_switch'
                ? 'bg-white text-emerald-800 shadow-sm font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Quick Role Switch
          </button>
          <button
            onClick={() => setActiveView('google_login')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${
              activeView === 'google_login'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Sign in with Google
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5">
          {activeView === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-emerald-700 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {currentUser.avatarUrl ? (
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-stone-900 truncate">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {currentUser.role}
                    </span>
                  </div>
                  <span className="text-xs text-stone-500 truncate block">
                    {currentUser.email}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    placeholder="Your legal or preferred name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Mobile Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono"
                    placeholder="+91 98810 00000"
                  />
                </div>
                <p className="text-[11px] text-stone-500 mt-1">
                  Zero SMS fees. No OTP required. Used only for direct mentor coordination.
                </p>
              </div>

              {/* Mandatory Consent Checkbox */}
              <div className="p-3 bg-emerald-50/60 border border-emerald-200/80 rounded-xl space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 w-4 h-4 text-emerald-600 border-stone-300 rounded focus:ring-emerald-500"
                  />
                  <span className="text-xs text-stone-800 leading-snug">
                    <strong>Consent Declaration:</strong> "I agree to receive event reminders and let my mentor see my phone number."
                  </span>
                </label>
                <p className="text-[11px] text-stone-500 pl-6 leading-relaxed">
                  Your phone number is visible <em>only</em> to the assigned mentor of the event you registered for, never to other volunteers or public users.
                </p>
              </div>

              {savedSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-medium text-center">
                  Profile updated successfully!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-all active:scale-[0.98]"
              >
                Save Profile
              </button>
            </form>
          )}

          {activeView === 'role_switch' && (
            <div className="space-y-3">
              <p className="text-xs text-stone-600 mb-2">
                Select any predefined persona to test Volunteer registration, Area Mentor attendance marking, or City Admin governance:
              </p>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {users.map((u) => {
                  const isCurrent = u.id === currentUser.id;
                  return (
                    <button
                      key={u.id}
                      onClick={() => {
                        loginAsUser(u.id);
                        onClose();
                      }}
                      className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                        isCurrent
                          ? 'bg-emerald-50 border-emerald-300 shadow-sm'
                          : 'bg-white border-stone-200 hover:border-emerald-200 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-stone-200 overflow-hidden shrink-0">
                          <img
                            src={u.avatarUrl}
                            alt={u.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-stone-900 truncate">
                              {u.name}
                            </span>
                            {isCurrent && (
                              <span className="text-[9px] bg-emerald-600 text-white px-1.5 py-0.2 rounded font-semibold">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-stone-500 block truncate">
                            {u.role.toUpperCase()} · {u.email}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-bold text-stone-800 tabular-nums">
                          {u.points} pts
                        </span>
                        <span className="block text-[10px] text-stone-500">
                          {u.level}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeView === 'google_login' && (
            <form onSubmit={handleGoogleSubmit} className="space-y-4">
              <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-white shadow-sm border border-stone-200 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.97 0 12s.45 3.83 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  Instant Google Sign-In
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  100% Free OAuth simulation. Uses your Google identity without third-party fees.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Google Account Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={googleEmail}
                    onChange={(e) => setGoogleEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    placeholder="e.g. yourname@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Your Display Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={googleName}
                    onChange={(e) => setGoogleName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    placeholder="e.g. Shubham Gawade"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Continue with Google</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
