import React from 'react';
import { 
  X, 
  Printer, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  QrCode, 
  Video, 
  ExternalLink
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';

export const AppointmentPassModal: React.FC = () => {
  const { activePassAppointment, isPassOpen, closePass } = useAppointment();

  if (!isPassOpen || !activePassAppointment) return null;

  const apt = activePassAppointment;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="p-4 bg-emerald-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-200" />
            <h3 className="text-base font-bold">Appointment Confirmed & Token Allotted</h3>
          </div>
          <button onClick={closePass} className="p-1 hover:bg-emerald-700 rounded-lg text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Pass Content */}
        <div id="printable-pass" className="p-6 space-y-5 bg-white">
          {/* Token Card */}
          <div className="bg-gradient-to-br from-brand-50 to-teal-50 border-2 border-brand-200 rounded-2xl p-5 text-center relative overflow-hidden">
            <div className="absolute top-2 right-2 text-brand-300 opacity-25">
              <QrCode className="w-20 h-20" />
            </div>

            <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-700 bg-white px-3 py-1 rounded-full shadow-xs border border-brand-200 inline-block">
              Hospital OPD Allotment Token
            </span>

            <div className="text-3xl sm:text-4xl font-black font-mono tracking-wider text-slate-900 my-2">
              {apt.tokenNumber}
            </div>

            <p className="text-xs text-slate-600 font-medium">
              Present this token number at the OPD registration counter on arrival.
            </p>
          </div>

          {/* Doctor & Hospital Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Doctor Assigned
              </span>
              <p className="font-bold text-slate-900 text-sm">{apt.doctorName}</p>
              <p className="text-brand-600 font-semibold">{apt.doctorSpecialty}</p>
              <p className="text-slate-500 text-[11px] flex items-center gap-1 pt-1">
                {apt.type === 'Video Call' ? (
                  <>
                    <Video className="w-3.5 h-3.5 text-brand-500" />
                    <span>Teleconsultation Mode</span>
                  </>
                ) : (
                  <>
                    <Building2 className="w-3.5 h-3.5 text-brand-500" />
                    <span>In-Person Hospital OPD</span>
                  </>
                )}
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Hospital & Room Allotment
              </span>
              <p className="font-bold text-slate-900 text-sm">{apt.hospitalName}</p>
              <p className="text-emerald-700 font-bold bg-emerald-100/60 px-2 py-0.5 rounded-md inline-block">
                Allotted: {apt.roomNumber}
              </p>
              <p className="text-slate-500 text-[11px] flex items-center gap-1 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{apt.hospitalAddress}</span>
              </p>
            </div>
          </div>

          {/* Schedule & Patient Info */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5 text-xs">
            <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-600" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Date:</span>
                  <span className="font-bold text-slate-800">{apt.date}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-600" />
                <div>
                  <span className="text-slate-400 text-[10px] block">Time Slot:</span>
                  <span className="font-bold text-slate-800">{apt.timeSlot}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-slate-700">
              <div>
                <span className="text-slate-400 text-[10px] block">Patient Name:</span>
                <span className="font-semibold text-slate-900">{apt.patientName} ({apt.patientAge}y, {apt.patientGender})</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">Contact:</span>
                <span className="font-semibold text-slate-900">{apt.patientPhone}</span>
              </div>
            </div>

            {apt.healthProblemsSummary && (
              <div className="pt-2 border-t border-slate-100">
                <span className="text-slate-400 text-[10px] block">Problem Description:</span>
                <p className="text-slate-700 text-xs mt-0.5 italic">
                  "{apt.healthProblemsSummary}"
                </p>
              </div>
            )}
          </div>

          {/* Video meeting link if video consultation */}
          {apt.type === 'Video Call' && apt.meetingLink && (
            <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs flex items-center justify-between">
              <div>
                <p className="font-bold text-teal-900">Virtual Room Ready</p>
                <p className="text-teal-700 text-[11px]">Join online 5 mins prior to slot</p>
              </div>
              <a
                href={apt.meetingLink}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg flex items-center gap-1 shadow-xs"
              >
                <span>Enter Room</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Important Advice */}
          <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              OPD Protocol & Fee Collection
            </p>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Consultation fee of <strong>₹{apt.totalFee}</strong> will be collected at the hospital counter. Please arrive 15 minutes before your time slot (IST) for vitals check (BP, pulse, temperature) and token verification.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Pass</span>
          </button>

          <button
            onClick={closePass}
            className="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
