import React from 'react';
import { 
  Star, 
  MapPin, 
  Clock, 
  BadgeCheck, 
  Video, 
  Building2, 
  Calendar, 
  ArrowRight,
  Eye,
  Navigation
} from 'lucide-react';
import { Doctor } from '../../types/doctor';
import { useAppointment } from '../../context/AppointmentContext';

interface DoctorCardProps {
  doctor: Doctor & { nearestDistanceKm?: number };
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const { openBooking, openDoctorDetail } = useAppointment();

  const primaryHospital = doctor.hospitalsServing[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand-400 transition-all duration-200 overflow-hidden flex flex-col justify-between">
      <div className="p-5 sm:p-6">
        {/* Top Header: Avatar, Name, Specialty, Rating */}
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={doctor.avatarUrl}
              alt={doctor.name}
              className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-100 shadow-sm"
            />
            {doctor.isVerified && (
              <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm" title="Verified Medical Council of India / NMC Doctor">
                <BadgeCheck className="w-5 h-5 text-brand-600 fill-brand-50" />
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 
                className="text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors cursor-pointer truncate" 
                onClick={() => openDoctorDetail(doctor)}
              >
                {doctor.name}
              </h3>
              {doctor.isTopRated && (
                <span className="px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-extrabold rounded-md uppercase tracking-wide">
                  Top Rated
                </span>
              )}
            </div>

            <p className="text-sm font-semibold text-brand-600 mt-0.5">
              {doctor.specialtyName}
            </p>

            <p className="text-xs text-slate-500 mt-0.5 truncate" title={doctor.qualifications.join(', ')}>
              {doctor.qualifications.join(' • ')}
            </p>

            <div className="flex items-center gap-3 mt-2 text-xs flex-wrap">
              <span className="flex items-center gap-1 font-bold text-slate-900 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/70">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {doctor.rating}
                <span className="text-slate-500 font-normal">({doctor.reviewCount} reviews)</span>
              </span>
              <span className="text-slate-500 font-medium">
                {doctor.experienceYears} Yrs Exp.
              </span>
              {doctor.nearestDistanceKm !== undefined && (
                <span className="flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                  <Navigation className="w-3 h-3 text-teal-600" />
                  {doctor.nearestDistanceKm} km away
                </span>
              )}
            </div>
          </div>
        </div>

        {/* In Which Hospital Serving */}
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-brand-500" />
                Serving At Hospital:
              </span>
              <span className="text-[11px] font-semibold text-brand-700">
                {primaryHospital.roomNumber}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800">
              {primaryHospital.hospitalName}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              OPD Days: <span className="font-medium text-slate-700">{primaryHospital.opdDays}</span>
            </p>
            {doctor.hospitalsServing.length > 1 && (
              <p className="text-[10px] text-brand-600 font-semibold mt-1">
                + Also serving at {doctor.hospitalsServing.length - 1} other hospital branch
              </p>
            )}
          </div>

          {/* Timing & Next Slot Badge (IST) */}
          <div className="flex items-center justify-between gap-2 text-xs bg-emerald-50/70 border border-emerald-200/80 px-3 py-2 rounded-xl text-emerald-800">
            <div className="flex items-center gap-1.5 font-medium truncate">
              <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Timings: {doctor.timings[0]?.timeRange || '09:30 AM - 01:30 PM IST'}</span>
            </div>
            <span className="shrink-0 font-bold bg-white px-2 py-0.5 rounded-md text-[11px] text-emerald-700 shadow-2xs border border-emerald-200">
              {doctor.nextAvailableSlot}
            </span>
          </div>
        </div>

        {/* Fees Breakdown in INR (₹) */}
        <div className="mt-3 flex items-center justify-between text-xs py-1">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500">In-Person OPD:</span>
            <span className="font-extrabold text-slate-900 text-sm">₹{doctor.consultationFee.inPersonFee}</span>
          </div>

          {doctor.consultationFee.videoFee > 0 && (
            <div className="flex items-center gap-1 text-slate-600">
              <Video className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-slate-500">Video:</span>
              <span className="font-bold text-slate-800">₹{doctor.consultationFee.videoFee}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center gap-2">
        <button
          onClick={() => openDoctorDetail(doctor)}
          className="flex-1 py-2.5 px-3 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Profile & Reviews</span>
        </button>

        <button
          onClick={() => openBooking(doctor)}
          className="flex-1 py-2.5 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-sm shadow-brand-600/30 flex items-center justify-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Slot Allotment</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
