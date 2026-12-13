import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, Doctor, PatientReview } from '../types/doctor';
import { DOCTORS } from '../data/doctors';

interface AppointmentContextType {
  appointments: Appointment[];
  activeDoctorForBooking: Doctor | null;
  selectedDoctorDetail: Doctor | null;
  activePassAppointment: Appointment | null;
  isBookingOpen: boolean;
  isDetailOpen: boolean;
  isPassOpen: boolean;
  isAppointmentsListOpen: boolean;
  isHospitalDirectoryOpen: boolean;
  isSymptomCheckerOpen: boolean;
  
  openBooking: (doctor: Doctor) => void;
  closeBooking: () => void;
  openDoctorDetail: (doctor: Doctor) => void;
  closeDoctorDetail: () => void;
  openPass: (appointment: Appointment) => void;
  closePass: () => void;
  openAppointmentsList: () => void;
  closeAppointmentsList: () => void;
  openHospitalDirectory: () => void;
  closeHospitalDirectory: () => void;
  openSymptomChecker: () => void;
  closeSymptomChecker: () => void;
  
  bookAppointment: (bookingData: Omit<Appointment, 'id' | 'tokenNumber' | 'createdAt' | 'status'>) => Appointment;
  cancelAppointment: (id: string) => void;
  addDoctorReview: (doctorId: string, review: Omit<PatientReview, 'id' | 'date' | 'helpfulCount'>) => void;
  doctorList: Doctor[];
}

const STORAGE_KEY = 'careplus_appointments_v1';

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-init-1',
    tokenNumber: 'CP-BLR-408',
    doctorId: 'doc-arun-sharma',
    doctorName: 'Dr. Arun K. Sharma, MD, DM',
    doctorSpecialty: 'Interventional Cardiology & Heart Failure',
    doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    hospitalId: 'apollo-hospital-bannerghatta',
    hospitalName: 'Apollo Hospital & Heart Center',
    hospitalAddress: '154/11, Opp IIMB, Bannerghatta Main Road, Bengaluru',
    roomNumber: 'OPD Chamber 204, 2nd Floor',
    date: '2026-11-12',
    timeSlot: '10:00 AM IST',
    type: 'In-Person',
    patientName: 'Rohan Verma',
    patientAge: 38,
    patientGender: 'Male',
    patientPhone: '+91 98450 23489',
    patientEmail: 'rohan.verma@example.com',
    healthProblemsSummary: 'Mild chest tightness after brisk walking and irregular pulse checkup.',
    totalFee: 1000,
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  }
];

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
    } catch {
      return INITIAL_APPOINTMENTS;
    }
  });

  const [doctorList, setDoctorList] = useState<Doctor[]>(DOCTORS);

  const [activeDoctorForBooking, setActiveDoctorForBooking] = useState<Doctor | null>(null);
  const [selectedDoctorDetail, setSelectedDoctorDetail] = useState<Doctor | null>(null);
  const [activePassAppointment, setActivePassAppointment] = useState<Appointment | null>(null);
  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isPassOpen, setIsPassOpen] = useState(false);
  const [isAppointmentsListOpen, setIsAppointmentsListOpen] = useState(false);
  const [isHospitalDirectoryOpen, setIsHospitalDirectoryOpen] = useState(false);
  const [isSymptomCheckerOpen, setIsSymptomCheckerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch (e) {
      console.error('Failed to save appointments to localStorage', e);
    }
  }, [appointments]);

  const openBooking = (doctor: Doctor) => {
    setActiveDoctorForBooking(doctor);
    setIsBookingOpen(true);
    setIsDetailOpen(false);
  };

  const closeBooking = () => {
    setActiveDoctorForBooking(null);
    setIsBookingOpen(false);
  };

  const openDoctorDetail = (doctor: Doctor) => {
    setSelectedDoctorDetail(doctor);
    setIsDetailOpen(true);
  };

  const closeDoctorDetail = () => {
    setSelectedDoctorDetail(null);
    setIsDetailOpen(false);
  };

  const openPass = (appointment: Appointment) => {
    setActivePassAppointment(appointment);
    setIsPassOpen(true);
  };

  const closePass = () => {
    setActivePassAppointment(null);
    setIsPassOpen(false);
  };

  const openAppointmentsList = () => setIsAppointmentsListOpen(true);
  const closeAppointmentsList = () => setIsAppointmentsListOpen(false);
  const openHospitalDirectory = () => setIsHospitalDirectoryOpen(true);
  const closeHospitalDirectory = () => setIsHospitalDirectoryOpen(false);
  const openSymptomChecker = () => setIsSymptomCheckerOpen(true);
  const closeSymptomChecker = () => setIsSymptomCheckerOpen(false);

  const bookAppointment = (
    bookingData: Omit<Appointment, 'id' | 'tokenNumber' | 'createdAt' | 'status'>
  ): Appointment => {
    const id = `apt-${Date.now()}`;
    const prefix = bookingData.doctorSpecialty.substring(0, 3).toUpperCase();
    const tokenRandom = Math.floor(100 + Math.random() * 900);
    const tokenNumber = `CP-${prefix}-${tokenRandom}`;

    const newAppointment: Appointment = {
      ...bookingData,
      id,
      tokenNumber,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      meetingLink: bookingData.type === 'Video Call' ? `https://careplus.health/room/${id}` : undefined,
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    return newAppointment;
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: 'Cancelled' } : apt))
    );
  };

  const addDoctorReview = (
    doctorId: string,
    reviewData: Omit<PatientReview, 'id' | 'date' | 'helpfulCount'>
  ) => {
    const newReview: PatientReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now',
      helpfulCount: 1,
    };

    setDoctorList((prevList) =>
      prevList.map((doc) => {
        if (doc.id === doctorId) {
          const updatedReviews = [newReview, ...doc.reviews];
          const newAvgRating = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...doc,
            rating: newAvgRating,
            reviewCount: updatedReviews.length,
            reviews: updatedReviews,
          };
        }
        return doc;
      })
    );

    // Also update selectedDoctorDetail if open
    if (selectedDoctorDetail && selectedDoctorDetail.id === doctorId) {
      setSelectedDoctorDetail((prev) => {
        if (!prev) return null;
        const updatedReviews = [newReview, ...prev.reviews];
        const newAvg = Number(
          (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
        );
        return {
          ...prev,
          rating: newAvg,
          reviewCount: updatedReviews.length,
          reviews: updatedReviews,
        };
      });
    }
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        activeDoctorForBooking,
        selectedDoctorDetail,
        activePassAppointment,
        isBookingOpen,
        isDetailOpen,
        isPassOpen,
        isAppointmentsListOpen,
        isHospitalDirectoryOpen,
        isSymptomCheckerOpen,
        openBooking,
        closeBooking,
        openDoctorDetail,
        closeDoctorDetail,
        openPass,
        closePass,
        openAppointmentsList,
        closeAppointmentsList,
        openHospitalDirectory,
        closeHospitalDirectory,
        openSymptomChecker,
        closeSymptomChecker,
        bookAppointment,
        cancelAppointment,
        addDoctorReview,
        doctorList,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointment = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointment must be used within AppointmentProvider');
  }
  return context;
};
