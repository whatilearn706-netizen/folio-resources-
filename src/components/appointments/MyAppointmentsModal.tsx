import React from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Building2, 
  Trash2, 
  FileText, 
  AlertCircle 
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';

export const MyAppointmentsModal: React.FC = () => {
  const { 
    appointments, 
    isAppointmentsListOpen, 
    closeAppointmentsList, 
    openPass, 
    cancelAppointment 
  } = useAppointment();

  if (!isAppointmentsListOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-brand-600 to-brand-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-brand-200" />
            <div>
              <h3 className="text-base font-bold">My Booked Appointments</h3>
              <p className="text-xs text-brand-100">
                Manage your hospital visits, token passes & slot allotments
              </p>
            </div>
          </div>
          <button onClick={closeAppointmentsList} className="p-1 hover:bg-brand-800 rounded-lg text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {appointments.length > 0 ? (
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className={`p-4 rounded-xl border transition-all ${
                    apt.status === 'Confirmed'
                      ? 'border-slate-200 bg-white hover:border-brand-400 shadow-xs'
                      : 'border-slate-200 bg-slate-50 opacity-75'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <img
                        src={apt.doctorAvatar}
                        alt={apt.doctorName}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">{apt.doctorName}</h4>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              apt.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-xs text-brand-600 font-semibold">{apt.doctorSpecialty}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Allotment Token
                      </span>
                      <span className="font-mono font-black text-brand-700 text-sm bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
                        {apt.tokenNumber}
                      </span>
                    </div>
                  </div>

                  {/* Visit Details */}
                  <div className="py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        <strong>{apt.hospitalName}</strong> ({apt.roomNumber})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        {apt.date} at <strong>{apt.timeSlot}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        Mode: <strong>{apt.type}</strong> (₹{apt.totalFee} fee)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 truncate">
                      <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        Patient: <strong>{apt.patientName}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => openPass(apt)}
                      className="px-3.5 py-1.5 text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Allotment Pass & QR</span>
                    </button>

                    {apt.status === 'Confirmed' && (
                      <button
                        onClick={() => cancelAppointment(apt.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Cancel Booking</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <AlertCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">No Appointments Booked Yet</p>
              <p className="text-xs text-slate-400 mt-1">
                Browse doctors and select a slot allotment to get your digital queue token.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={closeAppointmentsList}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
