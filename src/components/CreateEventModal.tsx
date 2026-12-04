import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventType, EventLevel } from '../types';
import { LeafletMap } from './LeafletMap';
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Trash2,
  Sprout,
  Users,
  Wrench,
  Truck,
  FileCheck,
  CheckCircle,
} from 'lucide-react';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (msg: string) => void;
  initialType?: EventType;
  linkedCleanEventId?: string;
  defaultSpot?: string;
  defaultLat?: number;
  defaultLng?: number;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialType = 'clean',
  linkedCleanEventId,
  defaultSpot = '',
  defaultLat = 18.4678,
  defaultLng = 74.5824,
}) => {
  const { currentUser, currentCity, activeAreas, createEvent, events } = useApp();

  const [type, setType] = useState<EventType>(initialType);
  const [title, setTitle] = useState(
    initialType === 'clean'
      ? 'Sunday Morning Community Cleanup'
      : 'Urban Afforestation Sapling Planting'
  );
  const [areaId, setAreaId] = useState(currentUser.assignedAreaId || activeAreas[0]?.id || '');
  const [specificSpot, setSpecificSpot] = useState(defaultSpot || '');
  const [date, setDate] = useState(() => {
    // Default to upcoming Sunday
    const d = new Date();
    const day = d.getDay();
    const diff = (7 - day) % 7 || 7;
    d.setDate(d.getDate() + diff);
    return d.toISOString().slice(0, 10);
  });
  const [startTime, setStartTime] = useState('08:00 AM');
  const [endTime, setEndTime] = useState('10:30 AM');
  const [latitude, setLatitude] = useState(defaultLat);
  const [longitude, setLongitude] = useState(defaultLng);
  const [eventLevel, setEventLevel] = useState<EventLevel>('area');
  const [methodInstructions, setMethodInstructions] = useState(
    'Phase 1: Segregate recyclable plastic from organic waste. Phase 2: Clear drain edge and sweep accumulated dust. Phase 3: Bag waste into municipal pickup trucks.'
  );
  const [selectedSupplies, setSelectedSupplies] = useState<string[]>([
    'Heavy rubber gloves',
    'Bio-degradable garbage bags',
    'Bamboo brooms',
    'Face masks',
  ]);
  const [customSupply, setCustomSupply] = useState('');
  const [disposalPlan, setDisposalPlan] = useState(
    'Municipal Corporation waste collection tipper vehicle scheduled at 10:45 AM.'
  );
  const [permissionNote, setPermissionNote] = useState(
    'Consent approved by Local Ward Office & Residents Welfare Association.'
  );

  if (!isOpen) return null;

  const area = activeAreas.find((a) => a.id === areaId) || activeAreas[0];

  const handleAddSupply = () => {
    if (customSupply.trim() && !selectedSupplies.includes(customSupply.trim())) {
      setSelectedSupplies([...selectedSupplies, customSupply.trim()]);
      setCustomSupply('');
    }
  };

  const toggleSupply = (supply: string) => {
    if (selectedSupplies.includes(supply)) {
      setSelectedSupplies(selectedSupplies.filter((s) => s !== supply));
    } else {
      setSelectedSupplies([...selectedSupplies, supply]);
    }
  };

  const capacityMap = {
    area: 15,
    city: 30,
    heavy_dirt: 50,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !specificSpot.trim()) {
      alert('Please fill in event title and specific spot location.');
      return;
    }

    createEvent({
      title: title.trim(),
      type,
      cityId: currentCity.id,
      cityName: currentCity.name,
      areaId: area.id,
      areaName: area.name,
      specificSpot: specificSpot.trim(),
      date,
      startTime,
      endTime,
      latitude,
      longitude,
      methodInstructions: methodInstructions.trim(),
      suppliesRequired: selectedSupplies,
      disposalPlan: disposalPlan.trim(),
      permissionNote: permissionNote.trim(),
      mentorId: currentUser.id,
      mentorName: currentUser.name,
      mentorPhone: currentUser.phone || '+91 98220 12345',
      eventLevel,
      capacity: capacityMap[eventLevel],
      linkedEventId: linkedCleanEventId,
    });

    onSuccess(`Event "${title}" successfully published for ${area.name}!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-emerald-950 bg-[#0c2217] text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-semibold">
              New Community Drive
            </span>
            <h2 className="font-heading text-base sm:text-lg font-bold text-white mt-0.5">
              Organize Drive in {currentCity.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1.5 rounded-lg transition-colors hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs text-stone-700">
          {/* Event Type Select */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1.5">
              Drive Objective
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setType('clean');
                  setTitle('Sunday Morning Community Cleanup');
                }}
                className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all ${
                  type === 'clean'
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold'
                    : 'border-stone-200 bg-stone-50 text-stone-600'
                }`}
              >
                <Trash2 className="w-4 h-4 text-emerald-700" />
                <span>1. Cleanup Drive</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setType('plant');
                  setTitle('Urban Afforestation Sapling Planting');
                }}
                className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all ${
                  type === 'plant'
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-bold'
                    : 'border-stone-200 bg-stone-50 text-stone-600'
                }`}
              >
                <Sprout className="w-4 h-4 text-emerald-700" />
                <span>2. Tree-Planting Drive</span>
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Event Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunday Mega Cleanup: Station Road Corner"
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Area & Event Level */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Neighborhood Area
              </label>
              <select
                value={areaId}
                onChange={(e) => setAreaId(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              >
                {activeAreas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (Mentor: {a.mentorName || 'Unassigned'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Event Level by Group Size
              </label>
              <select
                value={eventLevel}
                onChange={(e) => setEventLevel(e.target.value as EventLevel)}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              >
                <option value="area">Area Drive (~15 people)</option>
                <option value="city">City Drive (~30 people)</option>
                <option value="heavy_dirt">Heavy-Dirt Drive (~50 people)</option>
              </select>
            </div>
          </div>

          {/* Specific Spot */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Specific Society, Spot, or Corner
            </label>
            <input
              type="text"
              required
              value={specificSpot}
              onChange={(e) => setSpecificSpot(e.target.value)}
              placeholder="e.g. Railway East Gate &amp; Goods Yard Corner, Station Road"
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Start Time
              </label>
              <input
                type="text"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="08:00 AM"
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                End Time
              </label>
              <input
                type="text"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                placeholder="10:30 AM"
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Interactive Leaflet Pin Picker */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-stone-900 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>Set Location Pin (Interactive Leaflet Map)</span>
              </label>
              <span className="font-mono text-stone-500 text-[11px]">
                {latitude.toFixed(4)}, {longitude.toFixed(4)}
              </span>
            </div>
            <LeafletMap
              latitude={latitude}
              longitude={longitude}
              interactive={true}
              onLocationSelect={(lat, lng) => {
                setLatitude(lat);
                setLongitude(lng);
              }}
              className="h-48 w-full rounded-xl border border-stone-300"
            />
          </div>

          {/* Cleaning Method Instructions */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              How We Are Cleaning (Method &amp; Instructions)
            </label>
            <textarea
              rows={2}
              required
              value={methodInstructions}
              onChange={(e) => setMethodInstructions(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Supplies Required Checklist */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Supplies and Accessories Required
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {[
                'Heavy rubber gloves',
                'Bio-degradable garbage bags',
                'Bamboo brooms',
                'Face masks',
                'Saplings (Neem/Karanj)',
                'Spades & shovels',
                'Water cans',
                'Bamboo tree guards',
              ].map((item) => {
                const isSelected = selectedSupplies.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleSupply(item)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '} {item}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customSupply}
                onChange={(e) => setCustomSupply(e.target.value)}
                placeholder="Add custom accessory / kit"
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
              <button
                type="button"
                onClick={handleAddSupply}
                className="px-3 py-1.5 bg-stone-800 text-white text-xs font-semibold rounded-lg"
              >
                Add
              </button>
            </div>
          </div>

          {/* Disposal Plan & Permission Note */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Disposal Plan
              </label>
              <input
                type="text"
                required
                value={disposalPlan}
                onChange={(e) => setDisposalPlan(e.target.value)}
                placeholder="e.g. Municipal truck / Society compost"
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1">
                Permission Note
              </label>
              <input
                type="text"
                required
                value={permissionNote}
                onChange={(e) => setPermissionNote(e.target.value)}
                placeholder="e.g. Local authority / Society agreed"
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-stone-600 hover:text-stone-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all active:scale-[0.98]"
            >
              Publish Community Drive
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
