import React, { useState } from 'react';
import { 
  HeartPulse, 
  Calendar, 
  Building2, 
  HelpCircle, 
  PhoneCall, 
  MapPin, 
  Menu, 
  X,
  ShieldCheck,
  LocateFixed,
  Loader2
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { INDIAN_CITIES } from '../../utils/geoHelper';

export const Navbar: React.FC = () => {
  const { appointments, openAppointmentsList, openHospitalDirectory, openSymptomChecker } = useAppointment();
  const { selectedCity, setSelectedCity, detectUserLocation, isLocating, locationStatusMessage } = useDoctorFilter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeAppointmentsCount = appointments.filter(a => a.status === 'Confirmed').length;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Emergency & Announcement Top Bar - Indian Context */}
      <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-teal-800 text-white text-xs px-4 py-1.5 font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="font-semibold tracking-wide">National Emergency & Ambulance Hotline:</span>
            <a href="tel:115" className="font-bold underline hover:text-brand-100 flex items-center gap-1 bg-red-600/60 px-1.5 py-0.5 rounded">
              <PhoneCall className="w-3 h-3 inline" /> 115 / 112 (Toll Free)
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4 text-brand-100">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> NABH Accredited Indian Hospital Network
            </span>
            <span>•</span>
            <span>Live OPD Timings (IST)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & City Selector with "Use My Location" */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
                <HeartPulse className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                  Chun<span className="text-brand-500 font-black">chun</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 -mt-1">
                  India Health Network
                </span>
              </div>
            </a>

            {/* City Selector & GPS Detect Button */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100/90 border border-slate-200 text-xs font-medium text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-brand-600" />
              <span>City:</span>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
              >
                {INDIAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="h-4 w-px bg-slate-300 mx-1" />

              <button
                type="button"
                onClick={detectUserLocation}
                disabled={isLocating}
                title="Detect GPS location in India"
                className="flex items-center gap-1 text-[11px] font-bold text-brand-700 hover:text-brand-900 bg-white hover:bg-brand-50 px-2 py-0.5 rounded shadow-2xs border border-brand-200 transition-all"
              >
                {isLocating ? (
                  <Loader2 className="w-3 h-3 animate-spin text-brand-600" />
                ) : (
                  <LocateFixed className="w-3 h-3 text-brand-600" />
                )}
                <span>{isLocating ? 'Locating...' : 'Use My Location'}</span>
              </button>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button 
              onClick={openHospitalDirectory}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-brand-500" />
              <span>Hospitals & Clinics</span>
            </button>

            <button 
              onClick={openSymptomChecker}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>Symptom Guide</span>
            </button>

            <button 
              onClick={openAppointmentsList}
              className="relative px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-2 border border-slate-200"
            >
              <Calendar className="w-4 h-4 text-brand-600" />
              <span>My Appointments</span>
              {activeAppointmentsCount > 0 && (
                <span className="bg-brand-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>

            <a 
              href="tel:115"
              className="ml-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition-colors flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-red-600" />
              <span>Ambulance 115</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={detectUserLocation}
              disabled={isLocating}
              className="p-2 rounded-lg bg-brand-50 text-brand-700 border border-brand-200 text-xs flex items-center gap-1"
              title="Use My Current Location"
            >
              {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
            </button>

            <button 
              onClick={openAppointmentsList}
              className="relative p-2 rounded-lg text-slate-700 border border-slate-200 hover:bg-slate-100"
              title="My Appointments"
            >
              <Calendar className="w-5 h-5 text-brand-600" />
              {activeAppointmentsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] font-bold px-1.5 rounded-full">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Status bar if location detected */}
        {locationStatusMessage && (
          <div className="py-1 px-2 text-[11px] bg-brand-50 text-brand-800 border-t border-brand-100 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <LocateFixed className="w-3 h-3 text-brand-600" />
              {locationStatusMessage}
            </span>
            <span className="font-semibold text-emerald-700">Doctors sorted by nearest distance</span>
          </div>
        )}

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-slate-200 space-y-1">
            <div className="px-3 py-2 bg-slate-50 rounded-lg flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-600">Select City:</span>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-xs font-bold text-slate-900 bg-transparent focus:outline-none"
              >
                {INDIAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <button 
              onClick={() => { openHospitalDirectory(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <Building2 className="w-4 h-4 text-brand-500" />
              Hospitals & Clinics
            </button>
            <button 
              onClick={() => { openSymptomChecker(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              Symptom Guide (Find by problem)
            </button>
            <button 
              onClick={() => { openAppointmentsList(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-600" />
                My Booked Appointments
              </span>
              {activeAppointmentsCount > 0 && (
                <span className="bg-brand-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
