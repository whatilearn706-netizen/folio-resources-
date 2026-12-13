import React from 'react';
import { HeartPulse, PhoneCall, ShieldCheck, Clock, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Chun<span className="text-brand-400">chun</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Trusted healthcare discovery platform connecting patients to top-rated specialists, verified OPD timings, live hospital affiliations, and transparent slot allotments.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>NABH & NABL Accredited Hospital Network</span>
            </div>
          </div>

          {/* Emergency & Helpline */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Emergency & Helplines (India)
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-red-400" />
                <span className="text-white font-medium">National Ambulance:</span> 115 / 112
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-white font-medium">Chunchun Toll-Free:</span> 1800-200-5555
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>support@chunchun.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>OPD Desk: 8:00 AM - 8:30 PM IST</span>
              </li>
            </ul>
          </div>

          {/* Affiliated Hospitals */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Partner Hospital Hubs
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Apollo Hospitals (Bannerghatta, BLR)
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Manipal Hospital (Old Airport Rd, BLR)
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Fortis Memorial Research (Gurugram)
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Max Super Speciality (Saket, Delhi)
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Kokilaben Dhirubhai Ambani (Mumbai)
              </li>
            </ul>
          </div>

          {/* Medical Transparency Note */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Verified Allotments
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every token allotment issued by Chunchun is recognized directly at the respective hospital OPD reception desk. Consultation fees are collected with full receipt and breakdown.
            </p>
            <div className="mt-3 p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
              <span className="font-semibold text-amber-300">Important Note:</span> In acute life-threatening situations (cardiac arrest, severe trauma), proceed immediately to nearest emergency room.
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Chunchun Health Network. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Doctor Code of Conduct</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Patient Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
