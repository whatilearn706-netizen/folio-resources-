import React from 'react';
import { 
  X, 
  Building2, 
  MapPin, 
  PhoneCall, 
  Star, 
  ArrowRight
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { HOSPITALS } from '../../data/hospitals';

export const HospitalDirectoryModal: React.FC = () => {
  const { isHospitalDirectoryOpen, closeHospitalDirectory } = useAppointment();
  const { setSelectedHospitalId } = useDoctorFilter();

  if (!isHospitalDirectoryOpen) return null;

  const handleSelectHospital = (hospitalId: string) => {
    setSelectedHospitalId(hospitalId);
    closeHospitalDirectory();

    setTimeout(() => {
      const section = document.getElementById('doctors-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-brand-600 to-teal-700 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Partner Hospital & Clinic Network</h3>
              <p className="text-xs sm:text-sm text-brand-100">
                Explore affiliated hospital infrastructure, emergency desks, and serving doctors
              </p>
            </div>
          </div>
          <button onClick={closeHospitalDirectory} className="p-1 hover:bg-white/10 rounded-lg text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Hospitals */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[72vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOSPITALS.map((hosp) => (
              <div
                key={hosp.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                    <img
                      src={hosp.imageUrl}
                      alt={hosp.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{hosp.rating}</span>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-white">
                      {hosp.bedsCount} Inpatient Beds
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {hosp.name}
                    </h4>

                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{hosp.address}, {hosp.area}</span>
                    </p>

                    <div className="flex items-center gap-2 text-xs text-red-600 font-semibold bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
                      <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                      <span>Emergency OPD: {hosp.emergencyContact}</span>
                    </div>

                    {/* Facilities */}
                    <div className="pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        Key Medical Facilities:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {hosp.facilities.slice(0, 4).map((f, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100">
                  <button
                    onClick={() => handleSelectHospital(hosp.id)}
                    className="w-full py-2 px-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                  >
                    <span>View Doctors Serving at this Hospital</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={closeHospitalDirectory}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors"
          >
            Close Directory
          </button>
        </div>
      </div>
    </div>
  );
};
