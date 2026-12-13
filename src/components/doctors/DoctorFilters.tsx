import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  Stethoscope, 
  Building2, 
  Star,
  Video,
  UserCheck,
  LocateFixed,
  IndianRupee
} from 'lucide-react';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { SPECIALTIES } from '../../data/specialties';
import { HOSPITALS } from '../../data/hospitals';
import { SpecialtyId } from '../../types/doctor';

export const DoctorFilters: React.FC = () => {
  const {
    selectedSpecialty,
    setSelectedSpecialty,
    selectedHospitalId,
    setSelectedHospitalId,
    selectedMode,
    setSelectedMode,
    maxFee,
    setMaxFee,
    minRating,
    setMinRating,
    resetFilters,
    detectUserLocation,
    isLocating,
    selectedCity,
  } = useDoctorFilter();

  return (
    <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>Filters</span>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1 hover:underline"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Geolocation Quick Box */}
      <div className="bg-brand-50/70 p-3 rounded-xl border border-brand-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-brand-800 uppercase tracking-wider">
            Active City: {selectedCity}
          </span>
        </div>
        <button
          type="button"
          onClick={detectUserLocation}
          disabled={isLocating}
          className="w-full py-1.5 px-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs"
        >
          <LocateFixed className="w-3.5 h-3.5" />
          <span>{isLocating ? 'Detecting GPS...' : 'Use My Current Location'}</span>
        </button>
      </div>

      {/* Specialty Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Stethoscope className="w-3.5 h-3.5 text-brand-500" />
          Medical Specialty
        </label>
        <select
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value as SpecialtyId | 'all')}
          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Specialties ({SPECIALTIES.length})</option>
          {SPECIALTIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Hospital Affiliation Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-brand-500" />
          Hospital / Clinic
        </label>
        <select
          value={selectedHospitalId}
          onChange={(e) => setSelectedHospitalId(e.target.value)}
          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Partner Hospitals</option>
          {HOSPITALS.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name}
            </option>
          ))}
        </select>
      </div>

      {/* Consultation Mode */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Consultation Mode
        </label>
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setSelectedMode('all')}
            className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
              selectedMode === 'all'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedMode('in-person')}
            className={`py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
              selectedMode === 'in-person'
                ? 'bg-white text-brand-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3 h-3" />
            Hospital
          </button>
          <button
            onClick={() => setSelectedMode('video')}
            className={`py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
              selectedMode === 'video'
                ? 'bg-white text-brand-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-3 h-3" />
            Video
          </button>
        </div>
      </div>

      {/* Max Consultation Fee in INR (₹) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
            Max OPD Fee:
          </label>
          <span className="font-extrabold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
            ₹{maxFee}
          </span>
        </div>
        <input
          type="range"
          min="400"
          max="2000"
          step="100"
          value={maxFee}
          onChange={(e) => setMaxFee(Number(e.target.value))}
          className="w-full accent-brand-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-medium">
          <span>₹400</span>
          <span>₹1,200</span>
          <span>₹2,000</span>
        </div>
      </div>

      {/* Doctor Rating */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          Minimum Rating
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-all ${
                minRating === rating
                  ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {rating === 0 ? 'Any Rating' : `${rating} ★ & above`}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
