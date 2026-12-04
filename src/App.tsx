import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { UpcomingBanner } from './components/UpcomingBanner';
import { EventCard } from './components/EventCard';
import { EventDetailModal } from './components/EventDetailModal';
import { RegistrationModal } from './components/RegistrationModal';
import { MentorAttendanceModal } from './components/MentorAttendanceModal';
import { CreateEventModal } from './components/CreateEventModal';
import { CertificateModal } from './components/CertificateModal';
import { SafetyGuidelinesModal } from './components/SafetyGuidelinesModal';
import { AuthModal } from './components/AuthModal';
import { LeaderboardView } from './components/LeaderboardView';
import { CertificatesView } from './components/CertificatesView';
import { MyActivityView } from './components/MyActivityView';
import { TreeAdoptionView } from './components/TreeAdoptionView';
import { MentorDesk } from './components/MentorDesk';
import { AdminPanel } from './components/AdminPanel';
import { EventDrive, ImpactCertificate } from './types';
import {
  MapPin,
  Sparkles,
  Shuffle,
  Sprout,
  Trash2,
  Filter,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Layers,
  ChevronDown,
  Info,
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    currentCity,
    cities,
    setSelectedCityId,
    activeAreas,
    selectedAreaId,
    setSelectedAreaId,
    selectedFilterType,
    setSelectedFilterType,
    events,
    currentUser,
  } = useApp();

  // Navigation tab state
  const [activeTab, setActiveTab] = useState<string>('drives');

  // Modal states
  const [selectedEventForDetail, setSelectedEventForDetail] = useState<EventDrive | null>(null);
  const [selectedEventForRegister, setSelectedEventForRegister] = useState<EventDrive | null>(null);
  const [selectedEventForAttendance, setSelectedEventForAttendance] = useState<EventDrive | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<ImpactCertificate | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createInitialType, setCreateInitialType] = useState<'clean' | 'plant'>('clean');
  const [createLinkedCleanId, setCreateLinkedCleanId] = useState<string | undefined>(undefined);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Filter events based on selected City, Area, and Type
  const filteredEvents = events.filter((e) => {
    if (e.cityId !== currentCity.id) return false;
    if (selectedAreaId && e.areaId !== selectedAreaId) return false;
    if (selectedFilterType !== 'all' && e.type !== selectedFilterType) return false;
    return true;
  });

  // Random Spot Suggestion Handler
  const handleSuggestRandomSpot = () => {
    const areaEvents = events.filter(
      (e) => e.cityId === currentCity.id && (!selectedAreaId || e.areaId === selectedAreaId)
    );
    if (areaEvents.length > 0) {
      const randomEvent = areaEvents[Math.floor(Math.random() * areaEvents.length)];
      setSelectedEventForDetail(randomEvent);
      showToast(`Suggested Drive: "${randomEvent.title}" at ${randomEvent.specificSpot}!`);
    } else {
      showToast(`No upcoming drives found in this filter.`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans pb-24 md:pb-12 text-stone-900 selection:bg-emerald-200">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 max-w-sm bg-stone-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl border border-stone-700 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Bar adhering to Top Bar Contract */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenSafety={() => setIsSafetyModalOpen(true)}
      />

      {/* In-app Upcoming Drive Reminder Banner */}
      <UpcomingBanner onSelectEvent={(e) => setSelectedEventForDetail(e)} />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* DRIVES EXPLORER TAB */}
        {activeTab === 'drives' && (
          <div className="space-y-6">
            {/* Hero Banner with Generated Community Asset */}
            <div className="relative rounded-3xl overflow-hidden bg-[#0d2619] text-white border border-[#1b432e] shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px]">
                {/* Left Text Zone */}
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between z-10">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <span className="uppercase tracking-widest text-[11px]">Civic Environmental Movement</span>
                      <span>·</span>
                      <span>Zero Paid Services</span>
                      <span>·</span>
                      <span>Verified Outcomes</span>
                    </div>

                    <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                      Clean &amp; Green Sunday Drives
                    </h1>

                    <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
                      Transform dirty neighborhood garbage spots into living urban mini-forests. Volunteer as a <strong>Cleaner</strong> or <strong>Guardian</strong>, verify attendance with local area mentors, earn points, and receive official certificates.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-5">
                    <button
                      onClick={handleSuggestRandomSpot}
                      className="min-h-[44px] px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-[0_2px_10px_rgba(16,185,129,0.35)] transition-all flex items-center gap-2 active:scale-[0.98]"
                    >
                      <Shuffle className="w-4 h-4" />
                      <span>Suggest / Assign Spot</span>
                    </button>

                    <button
                      onClick={() => setIsSafetyModalOpen(true)}
                      className="min-h-[44px] px-4 py-2.5 bg-[#143524] hover:bg-[#1a442e] text-stone-200 border border-[#24573b] text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2"
                    >
                      <ShieldAlert className="w-4 h-4 text-amber-400" />
                      <span>Safety Rules &amp; Kit</span>
                    </button>
                  </div>
                </div>

                {/* Right Image Zone with high fidelity photo */}
                <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full">
                  <img
                    src="/src/assets/images/hero_clean_green_1792772248931.jpg"
                    alt="Community volunteers cleaning park and planting saplings"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2619] via-transparent lg:bg-gradient-to-r lg:from-[#0d2619] lg:to-transparent" />
                </div>
              </div>
            </div>

            {/* 4-Column Community KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-[#e8e4dc] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Total Garbage Cleared
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-heading text-2xl font-extrabold font-mono text-emerald-800 tabular-nums">
                    {events.reduce((sum, e) => sum + (e.wasteCollectedKg || 0), 0).toLocaleString()}
                  </span>
                  <span className="text-xs text-stone-500 font-medium">kg waste</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#e8e4dc] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Living Saplings Protected
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-heading text-2xl font-extrabold font-mono text-emerald-800 tabular-nums">
                    {events.reduce((sum, e) => sum + (e.saplingsPlantedCount || 0), 0)}
                  </span>
                  <span className="text-xs text-stone-500 font-medium">trees planted</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#e8e4dc] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Verified Civic Drives
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-heading text-2xl font-extrabold font-mono text-stone-900 tabular-nums">
                    {events.filter((e) => e.status === 'approved').length}
                  </span>
                  <span className="text-xs text-stone-500 font-medium">completed</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#e8e4dc] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Active Volunteer Network
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-heading text-2xl font-extrabold font-mono text-stone-900 tabular-nums">
                    240+
                  </span>
                  <span className="text-xs text-stone-500 font-medium">citizens</span>
                </div>
              </div>
            </div>

            {/* City, Area & Event Filter Control Bar */}
            <div className="bg-white rounded-2xl border border-[#e8e4dc] p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* City & Area Selectors */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>City:</span>
                  </div>
                  <select
                    value={currentCity.id}
                    onChange={(e) => {
                      setSelectedCityId(e.target.value);
                      setSelectedAreaId(null);
                    }}
                    className="px-3 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-xl font-bold text-stone-900 focus:outline-none focus:border-emerald-600"
                  >
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.state})
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 pl-2">
                    <span>Area:</span>
                  </div>
                  <select
                    value={selectedAreaId || ''}
                    onChange={(e) => setSelectedAreaId(e.target.value || null)}
                    className="px-3 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-xl font-semibold text-stone-900 focus:outline-none focus:border-emerald-600"
                  >
                    <option value="">All Neighborhood Areas</option>
                    {activeAreas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} (Mentor: {a.mentorName || 'Unassigned'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event Type Interactive Segmented Control */}
                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl self-start md:self-auto">
                  <button
                    onClick={() => setSelectedFilterType('all')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      selectedFilterType === 'all'
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    All Drives
                  </button>
                  <button
                    onClick={() => setSelectedFilterType('clean')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                      selectedFilterType === 'clean'
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cleanups</span>
                  </button>
                  <button
                    onClick={() => setSelectedFilterType('plant')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${
                      selectedFilterType === 'plant'
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Sprout className="w-3.5 h-3.5" />
                    <span>Tree-Planting</span>
                  </button>
                </div>
              </div>

              {/* Area Mentor Badge & Known Garbage Spots */}
              {selectedAreaId && (
                <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  {(() => {
                    const area = activeAreas.find((a) => a.id === selectedAreaId);
                    if (!area) return null;
                    return (
                      <>
                        <div className="text-stone-600 flex items-center gap-2">
                          <span className="font-semibold text-stone-900">
                            Assigned Area Mentor:
                          </span>
                          <span className="text-emerald-800 font-bold">
                            {area.mentorName || 'Open for Mentor Application'}
                          </span>
                          {area.mentorPhone && currentUser.consentGiven && (
                            <span className="font-mono text-stone-500">
                              ({area.mentorPhone})
                            </span>
                          )}
                        </div>

                        <div className="text-stone-500 flex items-center gap-1.5">
                          <span className="font-semibold text-stone-700">Hotspots:</span>
                          <span className="text-stone-600">
                            {area.garbageHotspots.join(' · ')}
                          </span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Drives Feed Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span className="font-semibold text-stone-800 uppercase tracking-wider">
                  Upcoming Neighborhood Drives ({filteredEvents.length})
                </span>
                <span>
                  Showing drives in {currentCity.name}
                </span>
              </div>

              {filteredEvents.length === 0 ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                    <Trash2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-stone-900">
                    No Drives Scheduled For This Selection
                  </h3>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto">
                    Try choosing "All Neighborhood Areas" or toggle between Cleanup and Planting drives.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onSelect={(e) => setSelectedEventForDetail(e)}
                      onOpenAttendance={(e) => setSelectedEventForAttendance(e)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MY ACTIVITY TAB */}
        {activeTab === 'my_drives' && (
          <MyActivityView
            onSelectEvent={(e) => setSelectedEventForDetail(e)}
            onOpenAttendance={(e) => setSelectedEventForAttendance(e)}
          />
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === 'certificates' && (
          <CertificatesView
            onSelectCertificate={(c) => setSelectedCertificate(c)}
          />
        )}

        {/* TREE ADOPTION TAB (Version 2 Sapling Protection) */}
        {activeTab === 'trees' && <TreeAdoptionView />}

        {/* LEADERBOARD TAB */}
        {activeTab === 'leaderboard' && <LeaderboardView />}

        {/* MENTOR DESK TAB */}
        {activeTab === 'mentor_desk' && (
          <MentorDesk
            onOpenCreateEvent={(type, linkedId) => {
              setCreateInitialType(type || 'clean');
              setCreateLinkedCleanId(linkedId);
              setIsCreateModalOpen(true);
            }}
            onOpenAttendance={(e) => setSelectedEventForAttendance(e)}
            onSelectEvent={(e) => setSelectedEventForDetail(e)}
          />
        )}

        {/* ADMIN PANEL TAB */}
        {activeTab === 'admin_panel' && <AdminPanel />}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEventForDetail}
        isOpen={!!selectedEventForDetail}
        onClose={() => setSelectedEventForDetail(null)}
        onOpenRegister={(e) => setSelectedEventForRegister(e)}
        onOpenSafety={() => setIsSafetyModalOpen(true)}
      />

      {/* Registration Modal */}
      <RegistrationModal
        event={selectedEventForRegister}
        isOpen={!!selectedEventForRegister}
        onClose={() => setSelectedEventForRegister(null)}
        onSuccess={(msg) => showToast(msg)}
      />

      {/* Mentor Attendance Tool Modal */}
      <MentorAttendanceModal
        event={selectedEventForAttendance}
        isOpen={!!selectedEventForAttendance}
        onClose={() => setSelectedEventForAttendance(null)}
        onSuccessMessage={(msg) => showToast(msg)}
      />

      {/* Create Event Modal */}
      <CreateEventModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setCreateLinkedCleanId(undefined);
        }}
        onSuccess={(msg) => showToast(msg)}
        initialType={createInitialType}
        linkedCleanEventId={createLinkedCleanId}
      />

      {/* Certificate Preview & PDF Download Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        isOpen={!!selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {/* Safety Guidelines Modal */}
      <SafetyGuidelinesModal
        isOpen={isSafetyModalOpen}
        onClose={() => setIsSafetyModalOpen(false)}
        mentorName={activeAreas[0]?.mentorName}
        mentorPhone={activeAreas[0]?.mentorPhone}
      />

      {/* Profile & Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
