import React from 'react';
import { useApp } from '../context/AppContext';
import { Leaf, User, ShieldAlert, Award, Globe, Sprout } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
  onOpenSafety: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuth,
  onOpenSafety,
}) => {
  const { currentUser, currentLanguage, setLanguage, t } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-[#0c2217] text-stone-100 border-b border-[#183d2b] shadow-xs backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-4 sm:px-6 h-16">
        {/* Zone 1: Brand Wordmark (Single text line with domain-native insignia) */}
        <button
          onClick={() => setActiveTab('drives')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 hover:opacity-95 transition-opacity group"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-600 group-hover:bg-emerald-500 transition-colors flex items-center justify-center text-white shadow-[0_2px_6px_rgba(16,185,129,0.3)]">
            <Leaf className="w-4 h-4 fill-white" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white">
            {t('app_title')}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-300">
          <button
            onClick={() => setActiveTab('drives')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
              activeTab === 'drives' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            {t('drives')}
            {activeTab === 'drives' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('my_drives')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
              activeTab === 'my_drives' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            {t('my_drives')}
            {activeTab === 'my_drives' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('trees')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white flex items-center gap-1.5 relative py-1 ${
              activeTab === 'trees' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            <Sprout className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t('trees')}</span>
            {activeTab === 'trees' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
              activeTab === 'certificates' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            {t('certificates')}
            {activeTab === 'certificates' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
              activeTab === 'leaderboard' ? 'text-emerald-400 font-semibold' : ''
            }`}
          >
            {t('leaderboard')}
            {activeTab === 'leaderboard' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
            )}
          </button>

          {currentUser.role === 'mentor' && (
            <button
              onClick={() => setActiveTab('mentor_desk')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
                activeTab === 'mentor_desk' ? 'text-emerald-400 font-semibold' : ''
              }`}
            >
              {t('mentor_desk')}
              {activeTab === 'mentor_desk' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
              )}
            </button>
          )}

          {currentUser.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin_panel')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-white relative py-1 ${
                activeTab === 'admin_panel' ? 'text-emerald-400 font-semibold' : ''
              }`}
            >
              {t('admin_panel')}
              {activeTab === 'admin_panel' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
              )}
            </button>
          )}

          <button
            onClick={onOpenSafety}
            className="flex items-center gap-1.5 text-xs text-amber-300/90 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 font-medium ml-1"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>{t('safety_rules')}</span>
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Quiet Language Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Selector */}
          <div className="flex items-center bg-[#07160e] rounded-lg p-0.5 border border-[#1e4832] text-xs">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-md font-semibold text-[11px] transition-all ${
                currentLanguage === 'en' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-stone-400 hover:text-stone-200'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2 py-1 rounded-md font-semibold text-[11px] transition-all ${
                currentLanguage === 'hi' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-stone-400 hover:text-stone-200'
              }`}
              title="हिंदी"
            >
              हिं
            </button>
            <button
              onClick={() => setLanguage('mr')}
              className={`px-2 py-1 rounded-md font-semibold text-[11px] transition-all ${
                currentLanguage === 'mr' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-stone-400 hover:text-stone-200'
              }`}
              title="मराठी"
            >
              मरा
            </button>
          </div>

          {/* User Persona & Role Button */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-stone-200 bg-[#122e20] hover:bg-[#183a29] rounded-xl border border-[#225038] transition-all active:scale-[0.98] whitespace-nowrap shrink-0 shadow-2xs"
            title="Switch user, change role, or edit profile"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-[10px] overflow-hidden shrink-0 border border-emerald-500/30">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-3 h-3" />
              )}
            </div>
            <div className="text-left hidden sm:block max-w-[110px] truncate">
              <span className="block font-semibold text-white leading-tight truncate">
                {currentUser.name}
              </span>
              <span className="block text-[10px] text-emerald-400 uppercase tracking-wider font-semibold">
                {currentUser.role}
              </span>
            </div>
            <span className="hidden sm:inline-block text-stone-300 text-[10px] font-mono tabular-nums bg-black/30 px-1.5 py-0.5 rounded border border-white/5">
              {currentUser.points} pts
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
