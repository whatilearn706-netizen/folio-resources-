import React from 'react';
import {
  Search,
  MapPin,
  Stethoscope,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  X,
  LocateFixed,
  Loader2,
  Ticket,
  Building2,
  Activity,
} from 'lucide-react';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { HOSPITALS } from '../../data/hospitals';
import { useAppointment } from '../../context/AppointmentContext';

const POPULAR_SYMPTOMS = [
  { label: 'Chest Heaviness & BP', symptom: 'Chest Pain' },
  { label: 'Viral Fever & Cough', symptom: 'Fever' },
  { label: 'Severe Acne & Hair Fall', symptom: 'Skin Rash' },
  { label: 'Knee & Joint Pain', symptom: 'Joint Pain' },
  { label: 'Diabetes & High Sugar', symptom: 'High BP check' },
  { label: 'Migraine & Headache', symptom: 'Migraine' },
  { label: 'Child Health & Vaccines', symptom: 'Child Fever' },
  { label: 'PCOD / Period Cramps', symptom: 'Irregular Periods' },
  { label: 'Stomach Acidity / Gas', symptom: 'Acid Reflux / GERD' },
];

const HERO_TRUST_BADGES = [
  {
    title: 'Zero Booking Charges',
    subtitle: 'Pay fee (₹) directly at hospital',
    icon: CheckCircle2,
    accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  },
  {
    title: 'Live Indian Timings',
    subtitle: 'Exact IST Morning & Evening shifts',
    icon: Clock,
    accent: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  },
  {
    title: 'AIIMS & PGI Doctors',
    subtitle: 'Top certified medical specialists',
    icon: ShieldCheck,
    accent: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
  },
  {
    title: 'Instant Allotment',
    subtitle: 'Digital OPD Queue Token',
    icon: Sparkles,
    accent: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
  },
];

export const HeroSearch: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedHospitalId,
    setSelectedHospitalId,
    activeSymptom,
    setActiveSymptom,
    resetFilters,
    detectUserLocation,
    isLocating,
    selectedCity,
  } = useDoctorFilter();

  const { openSymptomChecker } = useAppointment();

  const scrollToDoctors = () => {
    const listElement = document.getElementById('doctors-section');
    if (listElement) {
      listElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSymptomClick = (symptom: string) => {
    if (activeSymptom === symptom) {
      setActiveSymptom(null);
    } else {
      setActiveSymptom(symptom);
      scrollToDoctors();
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#07243b] to-[#052e34] pt-10 pb-12 text-white border-b border-slate-800">
      {/* Atmospheric background glows & subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.12)_1px,transparent_0)] [background-size:28px_28px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/5 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Hero Top: Headline + Live Token Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-sky-100 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>India&apos;s Verified Doctor OPD Timings (IST) &amp; Slot Allotment Network</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight leading-[1.12] text-white">
              Consult Top Doctors in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-teal-300 to-emerald-300">
                {selectedCity}
              </span>{' '}
              for Any Health Problem
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Check live hospital OPD schedules, cabin allotments, authentic Indian patient reviews, consultation fees in ₹, and generate your direct token pass in seconds.
            </p>

            {/* Quick Live Stats */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-xs text-slate-200">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  <strong className="text-white">Live IST</strong> OPD Queue
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-xs text-slate-200">
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>
                  <strong className="text-white">{HOSPITALS.length} Partner</strong> NABH Hubs
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.07] border border-white/10 text-xs text-slate-200">
                <Ticket className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  <strong className="text-white">₹0</strong> Platform Fee
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Elevated Search Dock */}
        <div className="mt-8 bg-white p-2.5 sm:p-3 rounded-2xl shadow-2xl shadow-slate-950/40 ring-1 ring-white/20">
          <div className="flex flex-col md:flex-row items-stretch gap-2">
            {/* Primary Search Input */}
            <div className="relative flex-1 flex items-center bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200 focus-within:border-brand-500 focus-within:bg-white transition-all">
              <Search className="w-5 h-5 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Doctor name, Specialty (e.g. Cardiology), or Problem (e.g. Fever, Knee pain)..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Hospital Selector */}
            <div className="flex items-center bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-200 focus-within:border-brand-500 focus-within:bg-white md:w-64 transition-all">
              <MapPin className="w-4 h-4 text-brand-600 shrink-0 mr-1.5" />
              <select
                value={selectedHospitalId}
                onChange={(e) => setSelectedHospitalId(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer font-medium"
              >
                <option value="all">All Hospitals &amp; Clinics</option>
                {HOSPITALS.map((hosp) => (
                  <option key={hosp.id} value={hosp.id}>
                    {hosp.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Use My Current Location GPS Button */}
            <button
              type="button"
              onClick={detectUserLocation}
              disabled={isLocating}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-brand-50 text-brand-700 border border-slate-200 hover:border-brand-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0"
              title="Detect your exact GPS location in India"
            >
              {isLocating ? (
                <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
              ) : (
                <LocateFixed className="w-4 h-4 text-brand-600" />
              )}
              <span className="whitespace-nowrap">{isLocating ? 'Locating...' : 'Use My Current Location'}</span>
            </button>

            {/* Find Button */}
            <button
              type="button"
              onClick={scrollToDoctors}
              className="px-6 py-2.5 bg-gradient-to-r from-brand-600 to-teal-600 hover:from-brand-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-brand-600/30 transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Search Doctors</span>
            </button>
          </div>
        </div>

        {/* Popular Symptoms Tags */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              <span>Common Health Problems in India:</span>
              {activeSymptom && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[11px] font-bold">
                  Active: {activeSymptom}
                  <button type="button" onClick={() => setActiveSymptom(null)} aria-label="Clear active symptom">
                    <X className="w-3 h-3 ml-0.5 hover:text-slate-700" />
                  </button>
                </span>
              )}
            </span>

            <button
              type="button"
              onClick={openSymptomChecker}
              className="lg:hidden text-xs font-semibold text-sky-300 hover:text-sky-200 flex items-center gap-1 hover:underline"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
              Not sure which specialist to choose? Symptom Guide
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {POPULAR_SYMPTOMS.map((item) => {
              const isSelected = activeSymptom === item.symptom;
              return (
                <button
                  type="button"
                  key={item.symptom}
                  onClick={() => handleSymptomClick(item.symptom)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-md shadow-emerald-500/20 font-bold'
                      : 'bg-white/[0.08] text-slate-200 border-white/15 hover:border-sky-300/50 hover:bg-white/[0.15]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            {(searchQuery || activeSymptom || selectedHospitalId !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs px-3 py-1.5 rounded-lg text-rose-200 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/30 font-semibold transition-colors"
              >
                Reset All
              </button>
            )}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
          {HERO_TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center gap-3 rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5 text-xs"
              >
                <div className={`p-2 rounded-lg border shrink-0 ${badge.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-white">{badge.title}</p>
                  <p className="text-[11px] text-slate-300">{badge.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
