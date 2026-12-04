import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TreeProfile } from '../types';
import { compressImageFile } from '../utils/imageCompression';
import {
  Sprout,
  ShieldCheck,
  Camera,
  CheckCircle2,
  Calendar,
  MapPin,
  Award,
  Sparkles,
  Heart,
  Droplets,
  AlertTriangle,
  Upload,
  User,
  Plus,
} from 'lucide-react';

export const TreeAdoptionView: React.FC = () => {
  const { trees, currentUser, adoptTree, addTreeUpdate, t } = useApp();

  const [selectedTreeForUpdate, setSelectedTreeForUpdate] = useState<TreeProfile | null>(null);
  const [updatePhoto, setUpdatePhoto] = useState<string>('');
  const [updateNotes, setUpdateNotes] = useState<string>('');
  const [aliveCheck, setAliveCheck] = useState<boolean>(true);
  const [isCompressing, setIsCompressing] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'my_adopted'>('all');

  const totalAliveTrees = trees.filter((tr) => tr.aliveStatus === 'thriving').length;

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsCompressing(true);
      const compressed = await compressImageFile(file, 1280, 960, 0.75);
      setUpdatePhoto(compressed);
    } catch (err) {
      console.error('Photo compression error:', err);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmitUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTreeForUpdate) return;
    if (!updatePhoto) {
      alert('Please snap or choose a current photo of the sapling.');
      return;
    }

    addTreeUpdate(selectedTreeForUpdate.id, updatePhoto, updateNotes, aliveCheck);
    setSelectedTreeForUpdate(null);
    setUpdatePhoto('');
    setUpdateNotes('');
  };

  const displayedTrees = trees.filter((tree) => {
    if (filterMode === 'my_adopted') {
      return tree.adopterId === currentUser.id;
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-900 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Sprout className="w-4 h-4" />
              <span>GUARDIAN TREE ADOPTION PROGRAM (30-DAY CYCLE)</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Adopt a Sapling. Protect It For 30 Days.
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed">
              Every cleanup drive is followed by tree planting. Guardians (Defenders) adopt the newly planted sapling, water it, and post weekly photo updates. If the tree survives 30 days, you earn +50 points and the honorary <strong>Clean, Plant, Protect Tri-Stewardship Badge</strong>!
            </p>
          </div>

          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 shrink-0">
            <div className="p-3.5 bg-emerald-900/80 rounded-2xl border border-emerald-800 text-center min-w-[130px]">
              <span className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider block">
                Total Trees Alive
              </span>
              <span className="text-2xl font-extrabold font-mono text-emerald-400 tabular-nums">
                {totalAliveTrees}
              </span>
            </div>

            {currentUser.hasCleanPlantProtectBadge && (
              <div className="p-2.5 bg-amber-500/20 border border-amber-400/40 rounded-xl text-center flex items-center gap-2 text-xs text-amber-200">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold text-[11px]">Tri-Steward Badge Earned!</span>
              </div>
            )}
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-emerald-700/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-3 bg-white p-2 rounded-2xl border border-stone-200">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              filterMode === 'all'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All Planted Saplings ({trees.length})
          </button>
          <button
            onClick={() => setFilterMode('my_adopted')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              filterMode === 'my_adopted'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            My Adopted Saplings ({trees.filter((t) => t.adopterId === currentUser.id).length})
          </button>
        </div>

        <span className="text-xs text-stone-500 pr-2 hidden sm:inline">
          {totalAliveTrees} of {trees.length} Thriving
        </span>
      </div>

      {/* Trees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedTrees.map((tree) => {
          const isAdoptedByMe = tree.adopterId === currentUser.id;
          const progressPercent = Math.min(100, Math.round((tree.daysAlive / 30) * 100));

          return (
            <div
              key={tree.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Metadata */}
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                    <Sprout className="w-4 h-4 text-emerald-600" />
                    <span>{tree.species}</span>
                  </div>
                  <span className="text-[11px] font-mono text-stone-400">
                    Planted {tree.plantedOn}
                  </span>
                </div>

                {/* Spot location & Drive */}
                <div>
                  <h3 className="text-base font-bold text-stone-900 leading-tight">
                    {tree.spotName}
                  </h3>
                  <span className="text-xs text-stone-500 block mt-0.5">
                    {tree.areaName}, {tree.cityName} · Source: {tree.saplingSource}
                  </span>
                </div>

                {/* Photo Thumbnail */}
                <div className="aspect-16/9 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 relative">
                  <img
                    src={tree.photoUrl}
                    alt={tree.species}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-stone-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs flex items-center gap-1">
                    {tree.treeGuardInstalled ? (
                      <>
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>Tree Guard Secure</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>No Guard</span>
                      </>
                    )}
                  </div>
                </div>

                {/* 30-Day Survival Progress Bar */}
                <div className="space-y-1.5 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-stone-700">
                      30-Day Survival Challenge
                    </span>
                    <span className="font-mono font-bold text-emerald-800">
                      {tree.daysAlive} / 30 Days ({progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        tree.daysAlive >= 30 ? 'bg-emerald-600' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-500 pt-0.5">
                    <span>Status: <strong className="text-emerald-800 capitalize">{tree.aliveStatus}</strong></span>
                    {tree.isBonusAwarded && (
                      <span className="text-amber-700 font-bold flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        <span>+50 Pts Bonus Claimed</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Updates count */}
                <div className="text-xs text-stone-500 flex items-center justify-between pt-1">
                  <span>Guardian Updates: <strong>{tree.updates.length} logs</strong></span>
                  {tree.adopterName ? (
                    <span className="text-stone-700 font-medium">
                      Guardian: <strong>{tree.adopterName}</strong> {isAdoptedByMe ? '(You)' : ''}
                    </span>
                  ) : (
                    <span className="text-amber-700 font-semibold">
                      Open for Adoption
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                {!tree.adopterId ? (
                  <button
                    onClick={() => {
                      adoptTree(tree.id);
                      alert(`You adopted ${tree.species}! Water it weekly and upload photos to earn points.`);
                    }}
                    className="px-4 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-xs transition-all flex items-center gap-1.5 active:scale-[0.98]"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>Adopt This Tree</span>
                  </button>
                ) : isAdoptedByMe ? (
                  <button
                    onClick={() => setSelectedTreeForUpdate(tree)}
                    className="px-4 py-2 text-xs font-bold bg-stone-900 hover:bg-stone-800 text-white rounded-xl shadow-xs transition-all flex items-center gap-1.5 active:scale-[0.98]"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Upload Weekly Photo Update</span>
                  </button>
                ) : (
                  <span className="text-xs text-stone-400 font-medium py-1">
                    Protected by Guardian {tree.adopterName}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Photo Update Modal */}
      {selectedTreeForUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
            <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                  Weekly Tree Protection Log
                </span>
                <h3 className="text-sm font-bold text-white mt-0.5">
                  {selectedTreeForUpdate.species}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTreeForUpdate(null)}
                className="text-stone-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitUpdate} className="p-5 space-y-4 text-xs text-stone-700">
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-stone-600">
                Snap or upload a photo showing the sapling's growth, fresh green leaves, and protective tree guard.
              </div>

              {/* Photo Input with in-browser compression */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-900">
                  Current Sapling Photo
                </label>
                <div className="aspect-16/9 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 overflow-hidden relative flex flex-col items-center justify-center">
                  {updatePhoto ? (
                    <img
                      src={updatePhoto}
                      alt="Tree update"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-4 text-center">
                      <Camera className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                      <span className="text-stone-500 block">Take Photo with Phone Camera</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-stone-900 mb-1">
                  Watering &amp; Soil Notes
                </label>
                <textarea
                  rows={2}
                  value={updateNotes}
                  onChange={(e) => setUpdateNotes(e.target.value)}
                  placeholder="e.g. Watered with 10L, mulched base, bamboo tree guard is firm."
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Alive Check Toggle */}
              <label className="flex items-center gap-2 cursor-pointer p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                <input
                  type="checkbox"
                  checked={aliveCheck}
                  onChange={(e) => setAliveCheck(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
                <span className="text-xs text-emerald-950 font-semibold">
                  Sapling is green and alive (Counts toward 30-day bonus)
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTreeForUpdate(null)}
                  className="px-4 py-2 text-xs text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCompressing}
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  {isCompressing ? 'Compressing...' : 'Save Weekly Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
