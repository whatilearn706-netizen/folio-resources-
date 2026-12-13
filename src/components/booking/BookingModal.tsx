import React, { useState, useMemo } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Video, 
  UserCheck, 
  ShieldCheck, 
  ArrowRight
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';
import { getUpcomingDays, generateSlotsForDoctor } from '../../utils/slotHelper';
import { HOSPITALS } from '../../data/hospitals';

export const BookingModal: React.FC = () => {
  const { activeDoctorForBooking, isBookingOpen, closeBooking, bookAppointment, openPass } = useAppointment();

  const days = useMemo(() => getUpcomingDays(7), []);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [consultationType, setConsultationType] = useState<'In-Person' | 'Video Call'>('In-Person');
  const [selectedHospitalIndex, setSelectedHospitalIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Patient form state
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<number>(28);
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('+91 98450 12345');
  const [patientEmail, setPatientEmail] = useState('');
  const [healthProblemsSummary, setHealthProblemsSummary] = useState('');
  const [formError, setFormError] = useState('');

  if (!isBookingOpen || !activeDoctorForBooking) return null;

  const doctor = activeDoctorForBooking;
  const currentHospital = doctor.hospitalsServing[selectedHospitalIndex] || doctor.hospitalsServing[0];
  const selectedDay = days[selectedDayIndex];

  // Generate slots for this doctor, hospital, and day
  const slots = generateSlotsForDoctor(
    doctor.id,
    currentHospital.hospitalId,
    currentHospital.hospitalName,
    selectedDay.dateString
  );

  const fee = consultationType === 'In-Person' 
    ? doctor.consultationFee.inPersonFee 
    : doctor.consultationFee.videoFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setFormError('Please select a time slot for your appointment.');
      return;
    }
    if (!patientName.trim()) {
      setFormError('Please provide the patient name.');
      return;
    }
    if (!patientPhone.trim()) {
      setFormError('Please provide a valid contact phone number.');
      return;
    }

    const hospData = HOSPITALS.find((h) => h.id === currentHospital.hospitalId);
    const resolvedAddress = hospData ? `${hospData.address}, ${hospData.city}` : currentHospital.hospitalName;

    const appointment = bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialtyName,
      doctorAvatar: doctor.avatarUrl,
      hospitalId: currentHospital.hospitalId,
      hospitalName: currentHospital.hospitalName,
      hospitalAddress: resolvedAddress,
      roomNumber: currentHospital.roomNumber,
      date: selectedDay.dateString,
      timeSlot: selectedSlot,
      type: consultationType,
      patientName: patientName.trim(),
      patientAge: Number(patientAge) || 25,
      patientGender,
      patientPhone: patientPhone.trim(),
      patientEmail: patientEmail.trim() || 'patient@example.in',
      healthProblemsSummary: healthProblemsSummary.trim() || 'Routine health consultation.',
      totalFee: fee,
    });

    closeBooking();
    openPass(appointment);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-brand-600 to-brand-700 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={doctor.avatarUrl}
              alt={doctor.name}
              className="w-14 h-14 rounded-xl object-cover border-2 border-white/20 shadow-sm shrink-0"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-200">
                Hospital Slot Allotment
              </span>
              <h3 className="text-lg font-bold text-white">{doctor.name}</h3>
              <p className="text-xs text-brand-100">{doctor.specialtyName}</p>
            </div>
          </div>
          <button onClick={closeBooking} className="p-1 hover:bg-brand-800 rounded-lg text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[72vh] overflow-y-auto">
          {formError && (
            <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-medium">
              {formError}
            </div>
          )}

          {/* 1. Mode and Hospital Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              1. Choose Consultation Type & Hospital
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConsultationType('In-Person')}
                className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  consultationType === 'In-Person'
                    ? 'border-brand-600 bg-brand-50/50 shadow-xs ring-1 ring-brand-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="p-2 rounded-lg bg-brand-100 text-brand-600">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Hospital Clinic Visit</p>
                  <p className="text-[11px] text-slate-500 font-medium">₹{doctor.consultationFee.inPersonFee} fee</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setConsultationType('Video Call')}
                className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  consultationType === 'Video Call'
                    ? 'border-brand-600 bg-brand-50/50 shadow-xs ring-1 ring-brand-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="p-2 rounded-lg bg-teal-100 text-teal-600">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">HD Video Consult</p>
                  <p className="text-[11px] text-slate-500 font-medium">₹{doctor.consultationFee.videoFee} fee</p>
                </div>
              </button>
            </div>

            {/* Hospital Selector if doctor serves at multiple */}
            {doctor.hospitalsServing.length > 1 && (
              <div className="mt-2">
                <label className="text-[11px] font-semibold text-slate-600 mb-1 block">
                  Select Hospital Branch:
                </label>
                <select
                  value={selectedHospitalIndex}
                  onChange={(e) => setSelectedHospitalIndex(Number(e.target.value))}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 font-medium"
                >
                  {doctor.hospitalsServing.map((h, i) => (
                    <option key={i} value={i}>
                      {h.hospitalName} ({h.roomNumber} - {h.opdDays})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* 2. Date Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-600" />
              2. Select Appointment Date
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {days.map((day, idx) => (
                <button
                  type="button"
                  key={day.dateString}
                  onClick={() => {
                    setSelectedDayIndex(idx);
                    setSelectedSlot(null);
                  }}
                  className={`p-2 rounded-xl border text-center transition-all ${
                    selectedDayIndex === idx
                      ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="block text-[10px] font-semibold opacity-80 uppercase">
                    {day.dayName}
                  </span>
                  <span className="block text-sm font-extrabold my-0.5">
                    {day.dayNumber}
                  </span>
                  <span className="block text-[9px] font-medium opacity-80">
                    {day.monthName}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Slot Allotment Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-600" />
                3. Choose Time Slot Allotment
              </span>
              <span className="text-[11px] font-normal text-slate-500">
                {slots.filter(s => s.isAvailable).length} slots available
              </span>
            </label>

            <div className="space-y-2 bg-slate-50/70 p-3 rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">
                Morning & Afternoon Sessions
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {slots.slice(0, 10).map((slot) => (
                  <button
                    type="button"
                    key={slot.id}
                    disabled={!slot.isAvailable}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all text-center ${
                      selectedSlot === slot.time
                        ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                        : slot.isAvailable
                        ? 'bg-white text-slate-800 border-slate-200 hover:border-brand-400 hover:bg-brand-50/40'
                        : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
                    }`}
                  >
                    <span>{slot.time}</span>
                    <span className="block text-[9px] font-normal opacity-75">
                      {slot.isAvailable ? `Token #${slot.tokenNumber}` : 'Full'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Patient Information & Health Problem */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-brand-600" />
              4. Patient Details & Health Problem
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Michael Scott"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="110"
                    value={patientAge}
                    onChange={(e) => setPatientAge(Number(e.target.value))}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Gender
                  </label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value as any)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  Phone Number (for SMS token) *
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full text-xs pl-8 pr-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-xs pl-8 pr-2.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                Health Problems / Symptoms (Doctor will review beforehand)
              </label>
              <textarea
                rows={2}
                value={healthProblemsSummary}
                onChange={(e) => setHealthProblemsSummary(e.target.value)}
                placeholder="e.g. Mild chest heaviness during evening walk, high BP reading, allergies or past medical history..."
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {/* Fee & Allotment Summary */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
            <div className="flex justify-between text-slate-600">
              <span>Doctor Consultation Fee ({consultationType})</span>
              <span className="font-semibold text-slate-900">₹{fee}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Hospital Registration & OPD Desk Service</span>
              <span className="text-emerald-700 font-semibold">FREE (Chunchun Covered)</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-slate-900">
              <span>Total Payable at Hospital:</span>
              <span className="text-brand-600">₹{fee}</span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Confirm & Generate Digital Allotment Token</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
