export type SpecialtyId = 
  | 'cardiology'
  | 'dermatology'
  | 'orthopedics'
  | 'neurology'
  | 'pediatrics'
  | 'general-medicine'
  | 'gynecology'
  | 'psychiatry'
  | 'ophthalmology'
  | 'oncology'
  | 'ent'
  | 'gastroenterology';

export interface Specialty {
  id: SpecialtyId;
  name: string;
  icon: string;
  description: string;
  commonSymptoms: string[];
}

export interface Hospital {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  area: string;
  latitude: number;
  longitude: number;
  rating: number;
  emergencyContact: string;
  departments: string[];
  facilities: string[];
  bedsCount: number;
  imageUrl: string;
}

export interface DoctorTiming {
  hospitalId: string;
  hospitalName: string;
  roomNumber: string;
  days: string[]; // e.g., ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
  timeRange: string; // e.g., "09:30 AM - 01:30 PM IST"
  period: 'Morning' | 'Afternoon' | 'Evening';
  sessionNote?: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  city: string;
  date: string;
  rating: number; // 1-5
  verifiedPatient: boolean;
  waitTime: string; // e.g., "< 15 mins", "30 mins"
  treatmentOutcome: 'Excellent' | 'Good' | 'Satisfactory';
  comment: string;
  helpfulCount: number;
}

export interface DoctorSlot {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:30 AM IST"
  period: 'Morning' | 'Afternoon' | 'Evening';
  isAvailable: boolean;
  hospitalId: string;
  hospitalName: string;
  tokenNumber: number;
}

export interface HospitalAffiliation {
  hospitalId: string;
  hospitalName: string;
  department: string;
  roomNumber: string;
  opdDays: string;
  consultationFee: number;
  distanceKm?: number;
}

export interface Doctor {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  avatarUrl: string;
  specialtyId: SpecialtyId;
  specialtyName: string;
  qualifications: string[]; // e.g. ["MBBS", "MD (AIIMS)", "DM (Cardiology)"]
  experienceYears: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  about: string;
  
  // Hospital Affiliations
  primaryHospitalId: string;
  hospitalsServing: HospitalAffiliation[];
  
  // Timings in IST
  timings: DoctorTiming[];
  
  // Fee in INR (₹)
  consultationFee: {
    inPersonFee: number;
    videoFee: number;
    followUpFreeDays: number;
  };
  
  // Reviews
  reviews: PatientReview[];
  
  // Next available slot summary
  nextAvailableSlot: string; // e.g., "Today at 04:30 PM IST"
  
  // Badges & certifications
  isVerified: boolean;
  isTopRated?: boolean;
}

export interface Appointment {
  id: string;
  tokenNumber: string; // e.g., "CP-DEL-842"
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  hospitalId: string;
  hospitalName: string;
  hospitalAddress: string;
  roomNumber: string;
  
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:30 AM IST"
  type: 'In-Person' | 'Video Call';
  
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  patientPhone: string;
  patientEmail: string;
  healthProblemsSummary: string;
  
  totalFee: number; // in ₹
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
  meetingLink?: string;
}
