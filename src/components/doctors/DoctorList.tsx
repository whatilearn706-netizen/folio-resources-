import React from 'react';
import { 
  ArrowUpDown, 
  AlertCircle, 
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';
import { useDoctorFilter, SortOption } from '../../context/DoctorFilterContext';
import { DoctorCard } from './DoctorCard';

interface DoctorListProps {
  onOpenMobileFilters?: () => void;
}

export const DoctorList: React.FC<DoctorListProps> = ({ onOpenMobileFilters }) => {
  const { 
    filteredDoctors, 
    sortBy, 
    setSortBy, 
    resetFilters,
    searchQuery,
    selectedSpecialty,
    activeSymptom
  } = useDoctorFilter();

  return (
    <div className="space-y-5">
      {/* List Header: Count, Active status, Sort dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          {onOpenMobileFilters && (
            <button
              onClick={onOpenMobileFilters}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 rounded-lg border border-slate-200"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-brand-600" />
              <span>Filters</span>
            </button>
          )}

          <div>
            <h2 className="text-base font-bold text-slate-900">
              Available Doctors ({filteredDoctors.length})
            </h2>
            <p className="text-xs text-slate-500">
              Showing verified OPD schedules & direct appointment tokens
            </p>
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-500 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-brand-500 cursor-pointer"
          >
            <option value="recommended">Recommended & Verified</option>
            <option value="distance">Nearest to Me (GPS Distance)</option>
            <option value="rating">Highest Patient Rating</option>
            <option value="experience">Years of Experience</option>
            <option value="fee-asc">Fee (₹): Low to High</option>
            <option value="fee-desc">Fee (₹): High to Low</option>
          </select>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-200">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            No Doctors Found
          </h3>
          <p className="text-xs text-slate-500 mb-5 leading-relaxed">
            We couldn't find any doctors matching your active filters
            {searchQuery && ` for "${searchQuery}"`}
            {selectedSpecialty !== 'all' && ` in ${selectedSpecialty}`}
            {activeSymptom && ` with symptom "${activeSymptom}"`}.
          </p>
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
