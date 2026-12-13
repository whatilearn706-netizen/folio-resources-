import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  Clock, 
  Building2, 
  BadgeCheck, 
  Calendar, 
  Video, 
  Languages, 
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  IndianRupee
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';
import { WriteReviewModal } from '../reviews/WriteReviewModal';

export const DoctorDetailModal: React.FC = () => {
  const { selectedDoctorDetail, isDetailOpen, closeDoctorDetail, openBooking } = useAppointment();
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);

  if (!isDetailOpen || !selectedDoctorDetail) return null;

  const doctor = selectedDoctorDetail;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Top Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-brand-600 via-brand-700 to-teal-700 text-white flex items-start justify-between">
          <div className="flex items-start gap-4">
            <img
              src={doctor.avatarUrl}
              alt={doctor.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/30 shadow-md shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {doctor.name}
                </h2>
                {doctor.isVerified && (
                  <span className="flex items-center gap-1 bg-white/20 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-brand-100 mt-0.5">
                {doctor.specialtyName}
              </p>
              <p className="text-xs text-brand-200 mt-0.5">
                {doctor.qualifications.join(' • ')}
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs">
                <span className="flex items-center gap-1 font-bold bg-white text-slate-900 px-2 py-0.5 rounded-md shadow-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {doctor.rating} ({doctor.reviewCount} Reviews)
                </span>
                <span className="text-brand-100 font-medium">
                  {doctor.experienceYears} Years Clinical Experience
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={closeDoctorDetail}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[72vh] overflow-y-auto">
          {/* About Doctor */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              About Doctor & Clinical Focus
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {doctor.about}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
              <Languages className="w-3.5 h-3.5 text-brand-500" />
              <span>Languages Spoken: <strong className="text-slate-800">{doctor.languages.join(', ')}</strong></span>
            </div>
          </div>

          {/* Section: In Which Hospital He/She is Serving */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-brand-600" />
              Hospitals & Clinics Where Doctor is Serving
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doctor.hospitalsServing.map((hosp, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-brand-400 shadow-xs transition-all">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md">
                      {hosp.department}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900">
                      ₹{hosp.consultationFee} Fee
                    </span>
                  </div>
                  <h5 className="text-sm font-bold text-slate-900 mt-1">
                    {hosp.hospitalName}
                  </h5>
                  <div className="mt-2 space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Allotment Room: <strong className="text-slate-800">{hosp.roomNumber}</strong></span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Available OPD Days: <strong className="text-slate-800">{hosp.opdDays}</strong></span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Doctor Timing & Schedule */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-600" />
              Weekly OPD Timings & Consultation Hours
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Hospital / Location</th>
                    <th className="p-3">Session Days</th>
                    <th className="p-3">OPD Timings</th>
                    <th className="p-3">Shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctor.timings.map((timing, i) => (
                    <tr key={i} className="hover:bg-slate-50/80">
                      <td className="p-3 font-semibold text-slate-900">
                        {timing.hospitalName}
                        <span className="block text-[11px] font-normal text-slate-500">
                          {timing.roomNumber}
                        </span>
                      </td>
                      <td className="p-3 text-slate-700">
                        {timing.days.join(', ')}
                      </td>
                      <td className="p-3 font-bold text-emerald-700">
                        {timing.timeRange}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-slate-100 font-medium text-slate-700 rounded-md">
                          {timing.period}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Consultation Fee Breakdown */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <IndianRupee className="w-4 h-4 text-emerald-600" />
              Consultation Fees (INR) & Follow-up Policy
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] text-slate-500 font-medium block">In-Person Hospital OPD</span>
                <span className="text-lg font-black text-slate-900 mt-1 block">
                  ₹{doctor.consultationFee.inPersonFee}
                </span>
                <span className="text-[10px] text-slate-500">Includes hospital registration</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[11px] text-slate-500 font-medium block flex items-center justify-center gap-1">
                  <Video className="w-3 h-3 text-brand-500" /> HD Video Teleconsult
                </span>
                <span className="text-lg font-black text-brand-600 mt-1 block">
                  ₹{doctor.consultationFee.videoFee}
                </span>
                <span className="text-[10px] text-slate-500">Digital prescription included</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <span className="text-[11px] text-emerald-700 font-medium block flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Free Follow-up
                </span>
                <span className="text-lg font-black text-emerald-800 mt-1 block">
                  {doctor.consultationFee.followUpFreeDays} Days
                </span>
                <span className="text-[10px] text-emerald-600">Zero fee for repeat queries</span>
              </div>
            </div>
          </div>

          {/* Section: Patient Reviews */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-brand-600" />
                Patient Reviews ({doctor.reviews.length})
              </h4>
              <button
                onClick={() => setIsWriteReviewOpen(true)}
                className="text-xs font-bold text-brand-600 hover:text-brand-800 hover:underline flex items-center gap-1"
              >
                + Write a Review
              </button>
            </div>

            <div className="space-y-3">
              {doctor.reviews.map((rev) => (
                <div key={rev.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{rev.patientName}</span>
                      {rev.city && (
                        <span className="text-slate-500 text-[11px]">({rev.city})</span>
                      )}
                      {rev.verifiedPatient && (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <ShieldCheck className="w-3 h-3" /> Verified Patient
                        </span>
                      )}
                    </div>
                    <span className="text-slate-400 text-[11px]">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px]">
                    <div className="flex text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-slate-500">Wait time: <strong>{rev.waitTime}</strong></span>
                    <span className="text-emerald-700 font-medium">Outcome: {rev.treatmentOutcome}</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed pt-1">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action CTA Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span>Next available slot: </span>
            <strong className="text-emerald-700">{doctor.nextAvailableSlot}</strong>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={closeDoctorDetail}
              className="flex-1 sm:flex-none px-4 py-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl"
            >
              Close
            </button>
            <button
              onClick={() => openBooking(doctor)}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Allotment Slot (₹{doctor.consultationFee.inPersonFee})</span>
            </button>
          </div>
        </div>
      </div>

      <WriteReviewModal
        doctorId={doctor.id}
        doctorName={doctor.name}
        isOpen={isWriteReviewOpen}
        onClose={() => setIsWriteReviewOpen(false)}
      />
    </div>
  );
};
