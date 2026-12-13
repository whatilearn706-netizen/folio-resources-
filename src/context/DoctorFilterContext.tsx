import React, { createContext, useContext, useState, useMemo } from 'react';
import { DOCTORS } from '../data/doctors';
import { Doctor, SpecialtyId } from '../types/doctor';
import { SPECIALTIES } from '../data/specialties';
import { HOSPITALS } from '../data/hospitals';
import { GeoCoordinates, INDIAN_CITIES, calculateDistanceKm, findClosestCity } from '../utils/geoHelper';

export type SortOption = 'recommended' | 'distance' | 'rating' | 'experience' | 'fee-asc' | 'fee-desc';

interface DoctorWithDistance extends Doctor {
  nearestDistanceKm?: number;
}

interface DoctorFilterContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedSpecialty: SpecialtyId | 'all';
  setSelectedSpecialty: (specialty: SpecialtyId | 'all') => void;
  selectedHospitalId: string | 'all';
  setSelectedHospitalId: (hospitalId: string | 'all') => void;
  selectedMode: 'all' | 'in-person' | 'video';
  setSelectedMode: (mode: 'all' | 'in-person' | 'video') => void;
  maxFee: number;
  setMaxFee: (fee: number) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  activeSymptom: string | null;
  setActiveSymptom: (symptom: string | null) => void;
  
  // Geolocation & City
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  userCoords: GeoCoordinates | null;
  isLocating: boolean;
  locationStatusMessage: string | null;
  detectUserLocation: () => void;

  resetFilters: () => void;
  filteredDoctors: DoctorWithDistance[];
  totalDoctorsCount: number;
}

const DoctorFilterContext = createContext<DoctorFilterContextType | undefined>(undefined);

export const DoctorFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId | 'all'>('all');
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | 'all'>('all');
  const [selectedMode, setSelectedMode] = useState<'all' | 'in-person' | 'video'>('all');
  const [maxFee, setMaxFee] = useState<number>(1500); // INR ₹1,500
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);

  // User location & city
  const [selectedCity, setSelectedCity] = useState<string>('Bengaluru');
  const [userCoords, setUserCoords] = useState<GeoCoordinates | null>({
    latitude: 12.9716,
    longitude: 77.5946,
  });
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatusMessage, setLocationStatusMessage] = useState<string | null>(null);

  const detectUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatusMessage('Geolocation not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationStatusMessage('Detecting your GPS location in India...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords: GeoCoordinates = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setUserCoords(coords);
        const closestCity = findClosestCity(coords.latitude, coords.longitude);
        setSelectedCity(closestCity.name);
        setIsLocating(false);
        setLocationStatusMessage(`Location detected: Near ${closestCity.name} (${coords.latitude.toFixed(2)}°N, ${coords.longitude.toFixed(2)}°E)`);
        setSortBy('distance');
      },
      () => {
        setIsLocating(false);
        // Fallback gracefully
        setLocationStatusMessage(`GPS access permission denied. Showing ${selectedCity}.`);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSpecialty('all');
    setSelectedHospitalId('all');
    setSelectedMode('all');
    setMaxFee(1500);
    setMinRating(0);
    setSortBy('recommended');
    setActiveSymptom(null);
  };

  const filteredDoctors = useMemo(() => {
    // 1. Compute distances for doctors
    const doctorsWithDistance: DoctorWithDistance[] = DOCTORS.map((doctor) => {
      let minDistance = Infinity;
      const affiliationsWithDistance = doctor.hospitalsServing.map((aff) => {
        const hosp = HOSPITALS.find((h) => h.id === aff.hospitalId);
        let dist = 3.5; // fallback
        if (hosp && userCoords) {
          dist = calculateDistanceKm(
            userCoords.latitude,
            userCoords.longitude,
            hosp.latitude,
            hosp.longitude
          );
        }
        if (dist < minDistance) minDistance = dist;
        return {
          ...aff,
          distanceKm: dist,
        };
      });

      return {
        ...doctor,
        hospitalsServing: affiliationsWithDistance,
        nearestDistanceKm: minDistance === Infinity ? undefined : minDistance,
      };
    });

    return doctorsWithDistance.filter((doctor) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = doctor.name.toLowerCase().includes(q);
        const matchesSpecialty = doctor.specialtyName.toLowerCase().includes(q);
        const matchesQual = doctor.qualifications.some((k) => k.toLowerCase().includes(q));
        const matchesHospital = doctor.hospitalsServing.some((h) => h.hospitalName.toLowerCase().includes(q));
        const matchesLanguages = doctor.languages.some((l) => l.toLowerCase().includes(q));
        
        const matchingSpecialties = SPECIALTIES.filter((s) =>
          s.commonSymptoms.some((sym) => sym.toLowerCase().includes(q))
        ).map((s) => s.id);
        const matchesSymptom = matchingSpecialties.includes(doctor.specialtyId);

        if (!matchesName && !matchesSpecialty && !matchesQual && !matchesHospital && !matchesLanguages && !matchesSymptom) {
          return false;
        }
      }

      // 2. Specialty Filter
      if (selectedSpecialty !== 'all' && doctor.specialtyId !== selectedSpecialty) {
        return false;
      }

      // 3. Hospital Filter
      if (selectedHospitalId !== 'all') {
        const servesAtHospital = doctor.hospitalsServing.some((h) => h.hospitalId === selectedHospitalId);
        if (!servesAtHospital) return false;
      }

      // 4. Mode
      if (selectedMode === 'video' && doctor.consultationFee.videoFee <= 0) {
        return false;
      }

      // 5. Fee in INR
      const fee = selectedMode === 'video' 
        ? doctor.consultationFee.videoFee 
        : doctor.consultationFee.inPersonFee;
      if (fee > maxFee) {
        return false;
      }

      // 6. Rating
      if (doctor.rating < minRating) {
        return false;
      }

      // 7. Active Symptom
      if (activeSymptom) {
        const spec = SPECIALTIES.find((s) => s.id === doctor.specialtyId);
        if (!spec || !spec.commonSymptoms.some((s) => s.toLowerCase() === activeSymptom.toLowerCase())) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'distance') {
        return (a.nearestDistanceKm || 999) - (b.nearestDistanceKm || 999);
      }
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'fee-asc') return a.consultationFee.inPersonFee - b.consultationFee.inPersonFee;
      if (sortBy === 'fee-desc') return b.consultationFee.inPersonFee - a.consultationFee.inPersonFee;
      return b.rating * 10 + b.experienceYears - (a.rating * 10 + a.experienceYears);
    });
  }, [searchQuery, selectedSpecialty, selectedHospitalId, selectedMode, maxFee, minRating, sortBy, activeSymptom, userCoords]);

  return (
    <DoctorFilterContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        selectedSpecialty,
        setSelectedSpecialty,
        selectedHospitalId,
        setSelectedHospitalId,
        selectedMode,
        setSelectedMode,
        maxFee,
        setMaxFee,
        minRating,
        setMinRating,
        sortBy,
        setSortBy,
        activeSymptom,
        setActiveSymptom,
        selectedCity,
        setSelectedCity: (city: string) => {
          setSelectedCity(city);
          const found = INDIAN_CITIES.find(c => c.name === city);
          if (found) {
            setUserCoords({ latitude: found.latitude, longitude: found.longitude });
          }
        },
        userCoords,
        isLocating,
        locationStatusMessage,
        detectUserLocation,
        resetFilters,
        filteredDoctors,
        totalDoctorsCount: DOCTORS.length,
      }}
    >
      {children}
    </DoctorFilterContext.Provider>
  );
};

export const useDoctorFilter = () => {
  const context = useContext(DoctorFilterContext);
  if (!context) {
    throw new Error('useDoctorFilter must be used within DoctorFilterProvider');
  }
  return context;
};
