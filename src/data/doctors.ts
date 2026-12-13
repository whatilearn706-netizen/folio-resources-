import { Doctor } from '../types/doctor';

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-arun-sharma',
    name: 'Dr. Arun K. Sharma, MD, DM',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'cardiology',
    specialtyName: 'Interventional Cardiology & Heart Failure',
    qualifications: ['MBBS (AIIMS New Delhi)', 'MD - Medicine', 'DM - Cardiology', 'FACC'],
    experienceYears: 18,
    rating: 4.9,
    reviewCount: 342,
    languages: ['Hindi', 'English', 'Punjabi'],
    about: 'Senior Consultant Interventional Cardiologist trained at AIIMS New Delhi. Expert in complex coronary angioplasty, hypertension management, preventive cardiac screening, and cardiac pacemaker implants.',
    primaryHospitalId: 'apollo-hospital-bannerghatta',
    hospitalsServing: [
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        department: 'Cardiology Center of Excellence',
        roomNumber: 'OPD Chamber 204, 2nd Floor',
        opdDays: 'Mon, Tue, Thu, Fri',
        consultationFee: 1000
      },
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        department: 'Cardiac Sciences Wing',
        roomNumber: 'OPD Suite 312, Block A',
        opdDays: 'Wed, Sat',
        consultationFee: 1100
      }
    ],
    timings: [
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        roomNumber: 'OPD Chamber 204',
        days: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
        timeRange: '09:30 AM - 01:30 PM IST',
        period: 'Morning',
        sessionNote: 'Walk-ins & Chunchun digital token priority'
      },
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        roomNumber: 'OPD Chamber 204',
        days: ['Monday', 'Thursday'],
        timeRange: '05:00 PM - 08:30 PM IST',
        period: 'Evening',
        sessionNote: 'Evening consultation for working professionals'
      },
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        roomNumber: 'OPD Suite 312',
        days: ['Wednesday', 'Saturday'],
        timeRange: '10:00 AM - 02:00 PM IST',
        period: 'Morning',
        sessionNote: 'Echo & Holter review clinic'
      }
    ],
    consultationFee: {
      inPersonFee: 1000,
      videoFee: 700,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-1',
        patientName: 'Rajesh Venkataraman',
        city: 'Bengaluru',
        date: '3 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Dr. Arun explained my father\'s angiography report very calmly in both Hindi and English. He avoided unnecessary stenting and controlled his BP with medication. Token system was very quick at Apollo counter.',
        helpfulCount: 45
      },
      {
        id: 'rev-2',
        patientName: 'Sunita Mehra',
        city: 'Delhi NCR',
        date: '2 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Great doctor with AIIMS background. Very polite and patient. Fee is completely justified for his expertise.',
        helpfulCount: 28
      }
    ],
    nextAvailableSlot: 'Today at 05:30 PM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-priya-nambiar',
    name: 'Dr. Priya Nambiar, MD, DNB',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'dermatology',
    specialtyName: 'Clinical Dermatology & Cosmetology',
    qualifications: ['MBBS (CMC Vellore)', 'MD (Dermatology)', 'Fellowship in Trichology'],
    experienceYears: 13,
    rating: 4.9,
    reviewCount: 280,
    languages: ['English', 'Hindi', 'Malayalam', 'Kannada'],
    about: 'Specialist in stubborn acne, eczema, fungal infections, scalp disorders, and laser therapies. Graduated with honors from CMC Vellore, focuses on evidence-based, steroid-free skin protocols.',
    primaryHospitalId: 'manipal-hospital-hal',
    hospitalsServing: [
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        department: 'Dermatology & Skin Clinic',
        roomNumber: 'Cabin 108, Ground Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 800
      }
    ],
    timings: [
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        roomNumber: 'Cabin 108',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '10:00 AM - 01:30 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        roomNumber: 'Cabin 108',
        days: ['Tuesday', 'Thursday'],
        timeRange: '04:30 PM - 07:30 PM IST',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 800,
      videoFee: 600,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-3',
        patientName: 'Ananya Deshmukh',
        city: 'Mumbai',
        date: '5 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Cured my severe contact dermatitis in 2 weeks without expensive creams. Very gentle consultation.',
        helpfulCount: 38
      }
    ],
    nextAvailableSlot: 'Today at 04:30 PM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-vikram-singh',
    name: 'Dr. Vikramaditya Singh, MS, MCh',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'orthopedics',
    specialtyName: 'Orthopaedics & Joint Replacement',
    qualifications: ['MBBS (PGI Chandigarh)', 'MS (Orthopaedics)', 'Fellow in Knee & Hip Arthroplasty (UK)'],
    experienceYears: 19,
    rating: 4.8,
    reviewCount: 310,
    languages: ['Hindi', 'English', 'Punjabi'],
    about: 'Renowned joint replacement specialist specializing in robotic knee surgery, arthroscopy, sports ligament repair (ACL), and chronic slip disc spine care.',
    primaryHospitalId: 'fortis-memorial-gurugram',
    hospitalsServing: [
      {
        hospitalId: 'fortis-memorial-gurugram',
        hospitalName: 'Fortis Memorial Research Institute (FMRI)',
        department: 'Bone & Joint Institute',
        roomNumber: 'Chamber 114, Block B',
        opdDays: 'Mon, Tue, Wed, Fri',
        consultationFee: 1200
      },
      {
        hospitalId: 'max-super-speciality-saket',
        hospitalName: 'Max Super Speciality Hospital',
        department: 'Orthopaedic OPD Suite',
        roomNumber: 'Room 205',
        opdDays: 'Thursday, Saturday',
        consultationFee: 1100
      }
    ],
    timings: [
      {
        hospitalId: 'fortis-memorial-gurugram',
        hospitalName: 'Fortis Memorial Research Institute (FMRI)',
        roomNumber: 'Chamber 114',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
        timeRange: '09:00 AM - 01:00 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'max-super-speciality-saket',
        hospitalName: 'Max Super Speciality Hospital',
        roomNumber: 'Room 205',
        days: ['Thursday', 'Saturday'],
        timeRange: '02:30 PM - 06:30 PM IST',
        period: 'Afternoon'
      }
    ],
    consultationFee: {
      inPersonFee: 1200,
      videoFee: 850,
      followUpFreeDays: 10
    },
    reviews: [
      {
        id: 'rev-4',
        patientName: 'Kailash Nath',
        city: 'Gurugram',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'My mother underwent partial knee replacement under Dr. Vikram. She was walking with support on day 2 itself. Highly recommended for joint problems.',
        helpfulCount: 52
      }
    ],
    nextAvailableSlot: 'Tomorrow at 10:15 AM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-meera-reddy',
    name: 'Dr. Meera S. Reddy, MD, DM',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813571-638f026385a4?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'neurology',
    specialtyName: 'Neurology & Headache Specialist',
    qualifications: ['MBBS (Osmania)', 'MD (Internal Medicine)', 'DM (Neurology - NIMHANS)'],
    experienceYears: 16,
    rating: 4.9,
    reviewCount: 220,
    languages: ['Telugu', 'Hindi', 'English', 'Kannada'],
    about: 'NIMHANS alumnus with deep clinical expertise in refractory migraines, nerve compression, peripheral neuropathy, epilepsy, and Parkinson’s disease management.',
    primaryHospitalId: 'apollo-hospital-bannerghatta',
    hospitalsServing: [
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        department: 'Neurosciences Department',
        roomNumber: 'Room 408, 4th Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 1000
      }
    ],
    timings: [
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        roomNumber: 'Room 408',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '10:00 AM - 02:00 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        roomNumber: 'Room 408',
        days: ['Wednesday', 'Friday'],
        timeRange: '05:00 PM - 07:30 PM IST',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 1000,
      videoFee: 750,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-5',
        patientName: 'Deepak V.',
        city: 'Hyderabad',
        date: '2 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Suffered from chronic migraine for 3 years. Dr. Meera\'s diagnosis and preventive medication made an unbelievable difference.',
        helpfulCount: 31
      }
    ],
    nextAvailableSlot: 'Today at 05:00 PM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-sneha-kulkarni',
    name: 'Dr. Sneha Kulkarni, MD',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'pediatrics',
    specialtyName: 'Pediatrics & Child Wellness',
    qualifications: ['MBBS (KEM Mumbai)', 'MD (Pediatrics)', 'Fellowship in Neonatology'],
    experienceYears: 14,
    rating: 4.9,
    reviewCount: 390,
    languages: ['Marathi', 'Hindi', 'English'],
    about: 'Compassionate child specialist focusing on infant nutrition, universal immunization, childhood asthma, recurrent cough/cold, and developmental milestones.',
    primaryHospitalId: 'kokilaben-hospital-mumbai',
    hospitalsServing: [
      {
        hospitalId: 'kokilaben-hospital-mumbai',
        hospitalName: 'Kokilaben Dhirubhai Ambani Hospital',
        department: 'Pediatric Clinic',
        roomNumber: 'Room 102, Child Wing',
        opdDays: 'Mon - Sat',
        consultationFee: 700
      }
    ],
    timings: [
      {
        hospitalId: 'kokilaben-hospital-mumbai',
        hospitalName: 'Kokilaben Dhirubhai Ambani Hospital',
        roomNumber: 'Room 102',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        timeRange: '09:30 AM - 01:30 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'kokilaben-hospital-mumbai',
        hospitalName: 'Kokilaben Dhirubhai Ambani Hospital',
        roomNumber: 'Room 102',
        days: ['Monday', 'Wednesday', 'Friday'],
        timeRange: '04:30 PM - 07:30 PM IST',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 700,
      videoFee: 500,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-6',
        patientName: 'Pooja Bhatia',
        city: 'Mumbai',
        date: '4 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Dr. Sneha is very gentle with infants. Vaccination was completely tear-free. Takes all doubts patiently.',
        helpfulCount: 64
      }
    ],
    nextAvailableSlot: 'Today at 04:45 PM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-suresh-iyer',
    name: 'Dr. Suresh Iyer, MD',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'general-medicine',
    specialtyName: 'Internal & General Medicine, Diabetology',
    qualifications: ['MBBS (Madras Medical College)', 'MD (Internal Medicine)', 'PG Diploma in Diabetology (UK)'],
    experienceYears: 21,
    rating: 4.8,
    reviewCount: 480,
    languages: ['Tamil', 'English', 'Hindi', 'Kannada'],
    about: 'Trusted physician with 21+ years handling chronic Type-2 diabetes, hypertension, seasonal dengue/malaria/viral fevers, thyroid disorders, and routine preventive health checks.',
    primaryHospitalId: 'manipal-hospital-hal',
    hospitalsServing: [
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        department: 'Internal Medicine OPD',
        roomNumber: 'Cabin 12, Ground Floor',
        opdDays: 'Mon - Sat',
        consultationFee: 600
      },
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        department: 'General OPD Wing',
        roomNumber: 'Room 101',
        opdDays: 'Tue, Thu',
        consultationFee: 700
      }
    ],
    timings: [
      {
        hospitalId: 'manipal-hospital-hal',
        hospitalName: 'Manipal Hospital & Super Speciality',
        roomNumber: 'Cabin 12',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        timeRange: '08:30 AM - 01:00 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'apollo-hospital-bannerghatta',
        hospitalName: 'Apollo Hospital & Heart Center',
        roomNumber: 'Room 101',
        days: ['Tuesday', 'Thursday'],
        timeRange: '04:00 PM - 07:30 PM IST',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 600,
      videoFee: 450,
      followUpFreeDays: 5
    },
    reviews: [
      {
        id: 'rev-7',
        patientName: 'Girish Kumar',
        city: 'Bengaluru',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Dr. Suresh is our family doctor for past 5 years. Controlled my HbA1c from 9.2 to 6.4 with disciplined diet and minimal medicine.',
        helpfulCount: 42
      }
    ],
    nextAvailableSlot: 'Today at 02:30 PM IST',
    isVerified: true
  },
  {
    id: 'doc-radhika-chatterjee',
    name: 'Dr. Radhika Chatterjee, MS, DNB',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813571-638f026385a4?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'gynecology',
    specialtyName: 'Obstetrics & Gynaecology, Infertility',
    qualifications: ['MBBS (Calcutta National Medical College)', 'MS (OBG)', 'Fellow in Reproductive Medicine'],
    experienceYears: 16,
    rating: 4.9,
    reviewCount: 310,
    languages: ['Bengali', 'Hindi', 'English'],
    about: 'Specialist in high-risk pregnancy management, PCOS lifestyle reversal, laparoscopic ovarian cyst surgery, and pre-conception counseling.',
    primaryHospitalId: 'max-super-speciality-saket',
    hospitalsServing: [
      {
        hospitalId: 'max-super-speciality-saket',
        hospitalName: 'Max Super Speciality Hospital',
        department: 'Women Wellness & Maternity Wing',
        roomNumber: 'Suite 201, 2nd Floor',
        opdDays: 'Mon, Wed, Fri, Sat',
        consultationFee: 900
      }
    ],
    timings: [
      {
        hospitalId: 'max-super-speciality-saket',
        hospitalName: 'Max Super Speciality Hospital',
        roomNumber: 'Suite 201',
        days: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
        timeRange: '10:00 AM - 02:00 PM IST',
        period: 'Morning'
      },
      {
        hospitalId: 'max-super-speciality-saket',
        hospitalName: 'Max Super Speciality Hospital',
        roomNumber: 'Suite 201',
        days: ['Tuesday', 'Thursday'],
        timeRange: '04:30 PM - 07:30 PM IST',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 900,
      videoFee: 650,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-8',
        patientName: 'Rhea Sen',
        city: 'Delhi',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Delivered my baby under Dr. Radhika\'s guidance. Extremely reassuring, available for emergency calls, and made the whole journey stress-free.',
        helpfulCount: 38
      }
    ],
    nextAvailableSlot: 'Tomorrow at 11:00 AM IST',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-amitabh-sinha',
    name: 'Dr. Amitabh Sinha, MS (ENT)',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'ent',
    specialtyName: 'ENT & Endoscopic Sinus Surgeon',
    qualifications: ['MBBS', 'MS (ENT - AIIMS New Delhi)', 'Fellow in Rhinology & Vertigo'],
    experienceYears: 15,
    rating: 4.8,
    reviewCount: 195,
    languages: ['Hindi', 'English'],
    about: 'Expert in chronic sinus congestion, allergic rhinitis, tonsil & adenoid issues, vertigo assessment, ear discharge, and snoring/sleep apnea evaluations.',
    primaryHospitalId: 'fortis-memorial-gurugram',
    hospitalsServing: [
      {
        hospitalId: 'fortis-memorial-gurugram',
        hospitalName: 'Fortis Memorial Research Institute (FMRI)',
        department: 'Head & Neck Surgery OPD',
        roomNumber: 'Chamber 302, 3rd Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 750
      }
    ],
    timings: [
      {
        hospitalId: 'fortis-memorial-gurugram',
        hospitalName: 'Fortis Memorial Research Institute (FMRI)',
        roomNumber: 'Chamber 302',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '09:30 AM - 01:30 PM IST',
        period: 'Morning'
      }
    ],
    consultationFee: {
      inPersonFee: 750,
      videoFee: 500,
      followUpFreeDays: 5
    },
    reviews: [
      {
        id: 'rev-9',
        patientName: 'Manish Tyagi',
        city: 'Noida',
        date: '3 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '10 mins',
        treatmentOutcome: 'Good',
        comment: 'Sinus endoscopy done in the clinic was very quick and gentle. Relieved from headache within 3 days of his treatment.',
        helpfulCount: 21
      }
    ],
    nextAvailableSlot: 'Today at 03:00 PM IST',
    isVerified: true
  }
];
