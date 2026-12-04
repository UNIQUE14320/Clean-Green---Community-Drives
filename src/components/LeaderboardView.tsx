import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Medal, Sprout, Trash2, Award, User, ShieldCheck, MapPin } from 'lucide-react';
import { VolunteerLevel } from '../types';

export const LeaderboardView: React.FC = () => {
  const { users, currentCity, activeAreas, selectedAreaId, setSelectedAreaId } = useApp();
  const [scope, setScope] = useState<'city' | 'area'>('city');

  // Filter users based on scope
  const filteredUsers = [...users]
    .filter((u) => {
      if (scope === 'area' && selectedAreaId) {
        return u.assignedAreaId === selectedAreaId || u.completedDrivesCount > 0;
      }
      return true;
    })
    .sort((a, b) => b.points - a.points);

  const getBadgeStyle = (level: VolunteerLevel) => {
    switch (level) {
      case 'Gold':
        return 'text-amber-800 bg-amber-100 border-amber-300';
      case 'Silver':
        return 'text-stone-700 bg-stone-100 border-stone-300';
      case 'Bronze':
        return 'text-amber-900 bg-amber-50 border-amber-200';
      default:
        return 'text-emerald-800 bg-emerald-100 border-emerald-300';
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header and Filter Controls */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-1">
            <Trophy className="w-4 h-4 text-emerald-600" />
            <span>COMMUNITY IMPACT RANKINGS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Leaderboard · {currentCity.name}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Volunteers and area mentors driving neighborhood transformations
          </p>
        </div>

        {/* Scope and Area Switchers */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-stone-100 p-1 rounded-xl">
            <button
              onClick={() => setScope('city')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                scope === 'city'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              City-Wide
            </button>
            <button
              onClick={() => setScope('area')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                scope === 'area'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              By Area
            </button>
          </div>

          {scope === 'area' && (
            <select
              value={selectedAreaId || ''}
              onChange={(e) => setSelectedAreaId(e.target.value || null)}
              className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-xl focus:outline-none focus:border-emerald-600"
            >
              <option value="">All Neighborhood Areas</option>
              {activeAreas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Top 3 Champions Podium */}
      {filteredUsers.length >= 3 && (
        <div className="bg-gradient-to-b from-[#0c2217] to-[#143424] rounded-2xl p-5 sm:p-7 text-white shadow-md border border-emerald-900/60">
          <div className="text-center mb-6">
            <span className="text-[11px] font-mono tracking-wider uppercase text-emerald-300 font-semibold">
              Top Ecological Impact Leaders
            </span>
            <h3 className="font-heading text-lg sm:text-2xl font-bold tracking-tight text-white mt-0.5">
              Honor Roll · {scope === 'city' ? currentCity.name : activeAreas.find((a) => a.id === selectedAreaId)?.name || currentCity.name}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end max-w-2xl mx-auto pt-4">
            {/* Rank 2 (Silver) */}
            {filteredUsers[1] && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-2">
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full border-2 border-stone-300 overflow-hidden bg-stone-700 shadow-md">
                    {filteredUsers[1].avatarUrl ? (
                      <img
                        src={filteredUsers[1].avatarUrl}
                        alt={filteredUsers[1].name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-stone-300 m-3 sm:m-4" />
                    )}
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-stone-200 text-stone-800 text-xs font-bold flex items-center justify-center border border-white shadow-xs">
                    🥈
                  </span>
                </div>
                <h4 className="font-heading text-xs sm:text-sm font-bold text-white truncate max-w-[95px] sm:max-w-[130px]">
                  {filteredUsers[1].name}
                </h4>
                <div className="text-[10px] text-stone-300 mt-0.5">
                  {filteredUsers[1].level} · {filteredUsers[1].completedDrivesCount} drives
                </div>
                <div className="mt-2 w-full bg-white/10 backdrop-blur-xs rounded-t-xl pt-3 pb-2.5 px-2 border-t border-stone-300/40">
                  <div className="font-mono text-base sm:text-xl font-bold text-white">
                    {filteredUsers[1].points}
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-emerald-200/80 font-mono">
                    {filteredUsers[1].treesAliveCount || 0} trees alive
                  </div>
                </div>
              </div>
            )}

            {/* Rank 1 (Gold - Elevated Center) */}
            {filteredUsers[0] && (
              <div className="flex flex-col items-center text-center -mt-4">
                <div className="text-xl sm:text-2xl mb-1 animate-bounce">👑</div>
                <div className="relative mb-2">
                  <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full border-3 border-amber-400 overflow-hidden bg-stone-800 shadow-xl ring-4 ring-amber-400/20">
                    {filteredUsers[0].avatarUrl ? (
                      <img
                        src={filteredUsers[0].avatarUrl}
                        alt={filteredUsers[0].name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-10 h-10 text-amber-200 m-4 sm:m-5" />
                    )}
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-400 text-amber-950 text-sm font-bold flex items-center justify-center border-2 border-white shadow-xs">
                    🥇
                  </span>
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-white truncate max-w-[110px] sm:max-w-[150px]">
                  {filteredUsers[0].name}
                </h4>
                <div className="text-[11px] text-amber-200 font-medium mt-0.5">
                  {filteredUsers[0].level} Champion · {filteredUsers[0].completedDrivesCount} drives
                </div>
                <div className="mt-2 w-full bg-amber-400/20 backdrop-blur-xs rounded-t-xl pt-4 pb-3.5 px-2 border-t-2 border-amber-400 shadow-inner">
                  <div className="font-mono text-lg sm:text-2xl font-bold text-amber-300">
                    {filteredUsers[0].points}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-amber-200 font-mono font-medium">
                    {filteredUsers[0].treesAliveCount || 0} trees alive
                  </div>
                </div>
              </div>
            )}

            {/* Rank 3 (Bronze) */}
            {filteredUsers[2] && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-2">
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full border-2 border-amber-700/80 overflow-hidden bg-stone-700 shadow-md">
                    {filteredUsers[2].avatarUrl ? (
                      <img
                        src={filteredUsers[2].avatarUrl}
                        alt={filteredUsers[2].name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-amber-200 m-3 sm:m-4" />
                    )}
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-700 text-white text-xs font-bold flex items-center justify-center border border-white shadow-xs">
                    🥉
                  </span>
                </div>
                <h4 className="font-heading text-xs sm:text-sm font-bold text-white truncate max-w-[95px] sm:max-w-[130px]">
                  {filteredUsers[2].name}
                </h4>
                <div className="text-[10px] text-stone-300 mt-0.5">
                  {filteredUsers[2].level} · {filteredUsers[2].completedDrivesCount} drives
                </div>
                <div className="mt-2 w-full bg-white/10 backdrop-blur-xs rounded-t-xl pt-3 pb-2.5 px-2 border-t border-amber-700/40">
                  <div className="font-mono text-base sm:text-xl font-bold text-white">
                    {filteredUsers[2].points}
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-emerald-200/80 font-mono">
                    {filteredUsers[2].treesAliveCount || 0} trees alive
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Levels Milestone Guide */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-stone-200 rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-lg bg-amber-800 text-white flex items-center justify-center font-bold text-sm shrink-0">
            🥉
          </div>
          <div>
            <span className="font-heading text-xs font-bold text-stone-900 block">Bronze Volunteer</span>
            <span className="text-[11px] text-stone-500">Achieved after 1 verified drive</span>
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-lg bg-stone-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            🥈
          </div>
          <div>
            <span className="font-heading text-xs font-bold text-stone-900 block">Silver Volunteer</span>
            <span className="text-[11px] text-stone-500">Achieved after 5 verified drives</span>
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
          <div className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
            🥇
          </div>
          <div>
            <span className="font-heading text-xs font-bold text-stone-900 block">Gold Champion</span>
            <span className="text-[11px] text-stone-500">Achieved after 15 verified drives</span>
          </div>
        </div>
      </div>

      {/* Leaderboard Roster Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center justify-between">
          <span className="font-heading text-xs font-bold text-stone-900 uppercase tracking-wider">
            Community Environmental Champions
          </span>
          <span className="text-xs text-stone-500 font-mono">
            {filteredUsers.length} Volunteers Ranked
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {filteredUsers.map((user, index) => {
            const isTopThree = index < 3;
            const rankBadges = ['🥇', '🥈', '🥉'];

            return (
              <div
                key={user.id}
                className={`p-4 sm:px-6 flex items-center justify-between gap-4 transition-colors ${
                  isTopThree ? 'bg-emerald-50/20 hover:bg-emerald-50/40' : 'hover:bg-stone-50/80'
                }`}
              >
                {/* Left: Rank & Avatar & Name */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-7 text-center font-bold font-mono text-sm shrink-0">
                    {isTopThree ? (
                      <span className="text-lg">{rankBadges[index]}</span>
                    ) : (
                      <span className="text-stone-400">#{index + 1}</span>
                    )}
                  </div>

                  <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden shrink-0 border border-stone-200">
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-5 h-5 text-stone-500 m-2.5" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-stone-900 truncate">
                        {user.name}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getBadgeStyle(
                          user.level
                        )}`}
                      >
                        {user.level}
                      </span>
                      {user.role === 'mentor' && (
                        <span className="text-[10px] bg-emerald-700 text-white font-semibold px-1.5 py-0.5 rounded">
                          Area Mentor
                        </span>
                      )}
                      {user.hasCleanPlantProtectBadge && (
                        <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 font-bold px-1.5 py-0.5 rounded flex items-center gap-1" title="Clean, Plant, Protect Tri-Stewardship Badge">
                          <span>🌱 Tri-Steward</span>
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-stone-500 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Trash2 className="w-3 h-3 text-stone-400" />
                        <span>{user.completedDrivesCount} drives</span>
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Sprout className="w-3 h-3 text-emerald-600" />
                        <span>{user.treesPlantedCount} planted</span>
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-emerald-800 font-semibold">
                        <ShieldCheck className="w-3 h-3 text-emerald-700" />
                        <span>{user.treesAliveCount || 0} plants alive</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Points */}
                <div className="text-right shrink-0">
                  <div className="text-base sm:text-lg font-bold font-mono tabular-nums text-emerald-800">
                    {user.points}
                  </div>
                  <span className="text-[10px] text-stone-400 uppercase font-semibold">
                    Points
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
