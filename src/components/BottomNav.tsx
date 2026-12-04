import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, CalendarCheck, Award, Trophy, UserCheck, ShieldCheck, Sprout } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuth,
}) => {
  const { currentUser } = useApp();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-stone-200 backdrop-blur-md pb-safe">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-2">
        {/* Tab 1: Drives Feed */}
        <button
          onClick={() => setActiveTab('drives')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'drives' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Drives</span>
        </button>

        {/* Tab 2: My Activity */}
        <button
          onClick={() => setActiveTab('my_drives')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'my_drives' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <CalendarCheck className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">My Drives</span>
        </button>

        {/* Tab 3: Adopted Trees */}
        <button
          onClick={() => setActiveTab('trees')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'trees' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Sprout className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Trees</span>
        </button>

        {/* Tab 4: Leaderboard */}
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'leaderboard' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] tracking-tight mt-1">Rankings</span>
        </button>

        {/* Tab 5: Role-specific or Profile */}
        {currentUser.role === 'mentor' ? (
          <button
            onClick={() => setActiveTab('mentor_desk')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'mentor_desk' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <UserCheck className="w-5 h-5" />
            <span className="text-[10px] tracking-tight mt-1">Mentor</span>
          </button>
        ) : currentUser.role === 'admin' ? (
          <button
            onClick={() => setActiveTab('admin_panel')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'admin_panel' ? 'text-emerald-700 font-semibold' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] tracking-tight mt-1">Admin</span>
          </button>
        ) : (
          <button
            onClick={onOpenAuth}
            className="flex flex-col items-center justify-center min-h-[44px] text-stone-500 hover:text-stone-800"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <span className="text-[10px] tracking-tight mt-1">Profile</span>
          </button>
        )}
      </div>
    </nav>
  );
};
