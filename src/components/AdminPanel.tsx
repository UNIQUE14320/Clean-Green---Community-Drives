import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Plus,
  MapPin,
  UserCheck,
  Building2,
  Trash2,
  Sprout,
  Users,
  CheckCircle2,
  AlertCircle,
  FileCheck,
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    cities,
    events,
    users,
    addCity,
    addArea,
    assignMentorToArea,
    registerNewMentor,
    approveEvent,
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'cities' | 'mentors' | 'approvals' | 'schema_guide'>('cities');
  const [copiedSql, setCopiedSql] = useState(false);

  // Form states for new City
  const [showAddCity, setShowAddCity] = useState(false);
  const [newCityName, setNewCityName] = useState('');
  const [newCityState, setNewCityState] = useState('Maharashtra');

  // Form states for new Area
  const [showAddArea, setShowAddArea] = useState(false);
  const [selectedCityForArea, setSelectedCityForArea] = useState(cities[0]?.id || '');
  const [newAreaName, setNewAreaName] = useState('');
  const [newAreaHotspots, setNewAreaHotspots] = useState('');
  const [newAreaSupplies, setNewAreaSupplies] = useState('');

  // Form states for new Mentor
  const [showAddMentor, setShowAddMentor] = useState(false);
  const [mentorName, setMentorName] = useState('');
  const [mentorEmail, setMentorEmail] = useState('');
  const [mentorPhone, setMentorPhone] = useState('');
  const [mentorAreaId, setMentorAreaId] = useState('');

  // All mentors in the system
  const allMentors = users.filter((u) => u.role === 'mentor');

  // Events pending approval
  const pendingEvents = events.filter((e) => e.status === 'completed');

  // Total system metrics
  const totalWasteKg = events.reduce((sum, e) => sum + (e.wasteCollectedKg || 0), 0);
  const totalTrees = events.reduce((sum, e) => sum + (e.saplingsPlantedCount || 0), 0);
  const totalDrives = events.filter((e) => e.status === 'approved').length;

  const handleCreateCity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCityName.trim()) return;
    addCity(newCityName.trim(), newCityState.trim());
    setNewCityName('');
    setShowAddCity(false);
  };

  const handleCreateArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAreaName.trim()) return;
    const hotspots = newAreaHotspots.split(',').map((s) => s.trim()).filter(Boolean);
    const supplies = newAreaSupplies.split(',').map((s) => s.trim()).filter(Boolean);
    addArea(selectedCityForArea, newAreaName.trim(), hotspots, supplies);
    setNewAreaName('');
    setNewAreaHotspots('');
    setNewAreaSupplies('');
    setShowAddArea(false);
  };

  const handleCreateMentor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentorName.trim() || !mentorEmail.trim() || !mentorAreaId) return;
    registerNewMentor(mentorName.trim(), mentorEmail.trim(), mentorPhone.trim(), mentorAreaId);
    setMentorName('');
    setMentorEmail('');
    setMentorPhone('');
    setShowAddMentor(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Admin Overview Strip */}
      <div className="bg-stone-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm border border-stone-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>CENTRAL ADMINISTRATIVE CONSOLE</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
              City &amp; Area Governance
            </h2>
            <p className="text-xs text-stone-300">
              Manage cities, neighborhood areas, verify mentors, and inspect system-wide civic outcomes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddCity(true)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add City</span>
            </button>
            <button
              onClick={() => setShowAddArea(true)}
              className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Area</span>
            </button>
            <button
              onClick={() => setShowAddMentor(true)}
              className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Assign Mentor</span>
            </button>
          </div>
        </div>

        {/* Aggregate KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-stone-800">
          <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80">
            <span className="text-[10px] text-stone-400 uppercase font-semibold block">Total Waste Cleared</span>
            <span className="text-lg font-bold font-mono text-emerald-400 tabular-nums">
              {totalWasteKg.toLocaleString()} kg
            </span>
          </div>

          <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80">
            <span className="text-[10px] text-stone-400 uppercase font-semibold block">Trees Planted</span>
            <span className="text-lg font-bold font-mono text-emerald-400 tabular-nums">
              {totalTrees} saplings
            </span>
          </div>

          <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80">
            <span className="text-[10px] text-stone-400 uppercase font-semibold block">Drives Completed</span>
            <span className="text-lg font-bold font-mono text-white tabular-nums">
              {totalDrives} drives
            </span>
          </div>

          <div className="p-3 bg-stone-800/80 rounded-xl border border-stone-700/80">
            <span className="text-[10px] text-stone-400 uppercase font-semibold block">Volunteers Active</span>
            <span className="text-lg font-bold font-mono text-white tabular-nums">
              {users.length} members
            </span>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-stone-200 bg-white rounded-t-2xl px-4 pt-2 gap-2">
        <button
          onClick={() => setActiveAdminTab('cities')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all ${
            activeAdminTab === 'cities'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          Cities &amp; Areas ({cities.length} Cities)
        </button>

        <button
          onClick={() => setActiveAdminTab('mentors')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all ${
            activeAdminTab === 'mentors'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          Area Mentors ({allMentors.length} Assigned)
        </button>

        <button
          onClick={() => setActiveAdminTab('approvals')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            activeAdminTab === 'approvals'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <span>Pending Approvals</span>
          {pendingEvents.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white font-bold text-[10px]">
              {pendingEvents.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveAdminTab('schema_guide')}
          className={`py-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            activeAdminTab === 'schema_guide'
              ? 'border-emerald-700 text-emerald-900'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          <span>Supabase SQL &amp; Setup Guide</span>
        </button>
      </div>

      {/* Tab 1: Cities & Areas Hierarchy */}
      {activeAdminTab === 'cities' && (
        <div className="space-y-4">
          {/* Add City Modal Dialog */}
          {showAddCity && (
            <form onSubmit={handleCreateCity} className="bg-white p-4 rounded-xl border border-stone-300 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-stone-900">Add New Municipal City</h4>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newCityName}
                  onChange={(e) => setNewCityName(e.target.value)}
                  placeholder="City Name (e.g. Daund, Baramati)"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  required
                  value={newCityState}
                  onChange={(e) => setNewCityState(e.target.value)}
                  placeholder="State (e.g. Maharashtra)"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddCity(false)}
                  className="px-3 py-1 text-xs text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-700 text-white text-xs font-bold rounded-lg"
                >
                  Save City
                </button>
              </div>
            </form>
          )}

          {/* Add Area Modal Dialog */}
          {showAddArea && (
            <form onSubmit={handleCreateArea} className="bg-white p-4 rounded-xl border border-stone-300 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-stone-900">Add Area to City</h4>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={selectedCityForArea}
                  onChange={(e) => setSelectedCityForArea(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg"
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={newAreaName}
                  onChange={(e) => setNewAreaName(e.target.value)}
                  placeholder="Area Name (e.g. Station Road, Gopalwadi)"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
              <input
                type="text"
                value={newAreaHotspots}
                onChange={(e) => setNewAreaHotspots(e.target.value)}
                placeholder="Garbage Hotspots (comma separated: Railway Naka, Bus Depot wall)"
                className="w-full px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddArea(false)}
                  className="px-3 py-1 text-xs text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-700 text-white text-xs font-bold rounded-lg"
                >
                  Save Area
                </button>
              </div>
            </form>
          )}

          {/* Cities List */}
          <div className="space-y-3">
            {cities.map((city) => (
              <div
                key={city.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-5 h-5 text-emerald-700" />
                    <div>
                      <h3 className="text-base font-bold text-stone-900">{city.name}</h3>
                      <span className="text-xs text-stone-500">{city.state} · {city.areas.length} Areas</span>
                    </div>
                  </div>
                </div>

                {/* Areas Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {city.areas.map((area) => (
                    <div
                      key={area.id}
                      className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-stone-900">{area.name}</span>
                        {area.mentorName ? (
                          <span className="text-emerald-800 font-semibold bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                            Mentor: {area.mentorName}
                          </span>
                        ) : (
                          <span className="text-amber-800 font-semibold bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                            No Mentor Assigned
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-stone-500">
                        <span className="font-semibold text-stone-700">Hotspots: </span>
                        {area.garbageHotspots.join(', ') || 'General residential areas'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Mentors Management */}
      {activeAdminTab === 'mentors' && (
        <div className="space-y-4">
          {showAddMentor && (
            <form onSubmit={handleCreateMentor} className="bg-white p-4 rounded-xl border border-stone-300 shadow-sm space-y-3">
              <h4 className="text-xs font-bold text-stone-900">Approve &amp; Assign Area Mentor</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={mentorName}
                  onChange={(e) => setMentorName(e.target.value)}
                  placeholder="Mentor Full Name"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg"
                />
                <input
                  type="email"
                  required
                  value={mentorEmail}
                  onChange={(e) => setMentorEmail(e.target.value)}
                  placeholder="Mentor Email"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg"
                />
                <input
                  type="tel"
                  required
                  value={mentorPhone}
                  onChange={(e) => setMentorPhone(e.target.value)}
                  placeholder="Phone Number (+91 ...)"
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg font-mono"
                />
                <select
                  required
                  value={mentorAreaId}
                  onChange={(e) => setMentorAreaId(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg"
                >
                  <option value="">Select Target Area</option>
                  {cities.flatMap((c) =>
                    c.areas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {c.name} - {a.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddMentor(false)}
                  className="px-3 py-1 text-xs text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-700 text-white text-xs font-bold rounded-lg"
                >
                  Register &amp; Authorize Mentor
                </button>
              </div>
            </form>
          )}

          <div className="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 overflow-hidden">
            {allMentors.map((mentor) => {
              const assignedAreaObj = cities
                .flatMap((c) => c.areas)
                .find((a) => a.id === mentor.assignedAreaId);

              return (
                <div
                  key={mentor.id}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs overflow-hidden">
                      {mentor.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-900">{mentor.name}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                          VERIFIED MENTOR
                        </span>
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        <span>{mentor.email}</span>
                        <span className="mx-1.5">·</span>
                        <span className="font-mono">{mentor.phone}</span>
                        <span className="mx-1.5">·</span>
                        <span className="font-semibold text-emerald-700">
                          Assigned: {assignedAreaObj ? assignedAreaObj.name : 'All Areas'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-stone-800 block">
                      {mentor.completedDrivesCount} drives organized
                    </span>
                    <span className="text-[10px] text-stone-400">
                      {mentor.points} mentor points
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Pending Approvals */}
      {activeAdminTab === 'approvals' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
          <h3 className="text-sm font-bold text-stone-900">
            Pending Drive Approvals ({pendingEvents.length})
          </h3>

          {pendingEvents.length === 0 ? (
            <div className="p-8 text-center bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-500">
              No pending drive submissions. All completed drives have been verified and certificates issued.
            </div>
          ) : (
            <div className="space-y-3">
              {pendingEvents.map((pe) => (
                <div
                  key={pe.id}
                  className="p-4 bg-stone-50 border border-stone-200 rounded-xl flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-stone-900 block">{pe.title}</span>
                    <span className="text-stone-500">
                      Mentor: {pe.mentorName} · Spot: {pe.specificSpot} · Cleared: {pe.wasteCollectedKg} kg
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      approveEvent(pe.id);
                      alert(`Event "${pe.title}" verified and approved!`);
                    }}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-xs"
                  >
                    Approve &amp; Release Certs
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Supabase Schema & Step-by-Step Free Cloud Deployment Guide */}
      {activeAdminTab === 'schema_guide' && (
        <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>FREE TIER SUPABASE POSTGRESQL &amp; DEPLOYMENT ARCHITECTURE</span>
              </div>
              <h3 className="text-base font-bold text-stone-900 mt-0.5">
                PostgreSQL Schema with Row Level Security (RLS)
              </h3>
              <p className="text-xs text-stone-500">
                Tables: profiles, cities, areas, spots, events, registrations, attendance, photos, points, trees, tree_updates.
              </p>
            </div>

            <button
              onClick={() => {
                const sqlText = `-- Clean & Green Supabase PostgreSQL Production Schema\n-- (See /supabase/schema.sql in repository)\nCREATE EXTENSION IF NOT EXISTS "uuid-ossp";\n-- Includes all 11 tables & RLS security policies`;
                navigator.clipboard.writeText(sqlText);
                setCopiedSql(true);
                setTimeout(() => setCopiedSql(false), 2000);
              }}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Schema'}</span>
            </button>
          </div>

          {/* Setup Guide Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <div className="w-6 h-6 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h4 className="font-bold text-stone-900">Create Free Supabase Project</h4>
              <p className="text-stone-600 leading-relaxed text-[11px]">
                Go to <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-emerald-700 underline font-semibold">supabase.com</a>, create a free project, open the <strong>SQL Editor</strong>, and paste <code>/supabase/schema.sql</code>. It creates all tables and RLS policies in 2 seconds.
              </p>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <div className="w-6 h-6 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h4 className="font-bold text-stone-900">Enable Google Auth</h4>
              <p className="text-stone-600 leading-relaxed text-[11px]">
                In Supabase Dashboard $\rightarrow$ <strong>Authentication</strong> $\rightarrow$ <strong>Providers</strong> $\rightarrow$ enable <strong>Google</strong>. Add your Google OAuth Client ID and Secret (from Google Cloud Console free tier).
              </p>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <div className="w-6 h-6 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h4 className="font-bold text-stone-900">Deploy Free to Vercel</h4>
              <p className="text-stone-600 leading-relaxed text-[11px]">
                Push your GitHub repo to <strong>Vercel</strong> or <strong>Cloudflare Pages</strong>. In project settings, add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>. Free hosting with zero monthly costs!
              </p>
            </div>
          </div>

          {/* SQL Preview Box */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-stone-900 block">
              Database Schema Preview (File: <code>/supabase/schema.sql</code>)
            </span>
            <pre className="p-4 bg-stone-900 text-emerald-400 font-mono text-[11px] rounded-xl overflow-x-auto max-h-72 leading-relaxed">
{`-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL CHECK (role IN ('volunteer', 'mentor', 'admin')),
    consent BOOLEAN NOT NULL DEFAULT false,
    points INTEGER NOT NULL DEFAULT 0,
    level TEXT NOT NULL DEFAULT 'Bronze'
);

-- 2. EVENTS TABLE (Cleanup & Tree Planting Drives)
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL CHECK (type IN ('clean', 'plant')),
    area_id UUID NOT NULL,
    spot_id UUID,
    title TEXT NOT NULL,
    date DATE NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    method TEXT NOT NULL,
    disposal_plan TEXT NOT NULL,
    mentor_id UUID NOT NULL,
    linked_event UUID REFERENCES public.events(id),
    status TEXT NOT NULL DEFAULT 'upcoming'
);

-- 3. TREES & WEEKLY PROTECTIVE UPDATES TABLE
CREATE TABLE public.trees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id),
    adopter_id UUID REFERENCES public.profiles(id),
    species TEXT NOT NULL,
    tree_guard_installed BOOLEAN DEFAULT true,
    planted_on DATE NOT NULL DEFAULT CURRENT_DATE,
    alive_status TEXT DEFAULT 'thriving',
    days_alive INTEGER DEFAULT 0,
    is_bonus_awarded BOOLEAN DEFAULT false
);`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
