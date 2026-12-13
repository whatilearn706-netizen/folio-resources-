import React, { useState } from 'react';
import { AppointmentProvider } from './context/AppointmentContext';
import { DoctorFilterProvider } from './context/DoctorFilterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSearch } from './components/hero/HeroSearch';
import { DoctorFilters } from './components/doctors/DoctorFilters';
import { DoctorList } from './components/doctors/DoctorList';
import { DoctorDetailModal } from './components/doctors/DoctorDetailModal';
import { BookingModal } from './components/booking/BookingModal';
import { AppointmentPassModal } from './components/booking/AppointmentPassModal';
import { MyAppointmentsModal } from './components/appointments/MyAppointmentsModal';
import { HospitalDirectoryModal } from './components/hospitals/HospitalDirectoryModal';
import { SymptomCheckerModal } from './components/hero/SymptomCheckerModal';
import { X } from 'lucide-react';

const AppContent: React.FC = () => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <HeroSearch />

      {/* Main Doctors Section */}
      <main id="doctors-section" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24">
            <DoctorFilters />
          </div>

          {/* Doctors Listing */}
          <div className="lg:col-span-3">
            <DoctorList onOpenMobileFilters={() => setMobileFiltersOpen(true)} />
          </div>
        </div>
      </main>

      {/* Mobile Filters Slide-over / Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 lg:hidden">
          <div className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">Filter Doctors</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 hover:bg-slate-200 rounded-lg text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 max-h-[75vh] overflow-y-auto">
              <DoctorFilters />
            </div>
            <div className="p-3 bg-slate-50 border-t border-slate-200">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Apply Filters & View Results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <DoctorDetailModal />
      <BookingModal />
      <AppointmentPassModal />
      <MyAppointmentsModal />
      <HospitalDirectoryModal />
      <SymptomCheckerModal />

      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AppointmentProvider>
      <DoctorFilterProvider>
        <AppContent />
      </DoctorFilterProvider>
    </AppointmentProvider>
  );
}

export default App;
