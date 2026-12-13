import { Specialty } from '../types/doctor';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'general-medicine',
    name: 'General Physician / Internal Medicine',
    icon: 'Stethoscope',
    description: 'First point of contact for fever, flu, chronic illnesses, and overall body checkups.',
    commonSymptoms: ['Fever', 'Fatigue', 'Cold & Cough', 'Body Pain', 'Digestive issues', 'High BP check']
  },
  {
    id: 'cardiology',
    name: 'Cardiology & Heart Care',
    icon: 'HeartPulse',
    description: 'Expert care for chest pain, heart rhythms, high cholesterol, and cardiovascular health.',
    commonSymptoms: ['Chest Pain', 'Shortness of breath', 'High Blood Pressure', 'Palpitations', 'Dizziness', 'Swollen ankles']
  },
  {
    id: 'dermatology',
    name: 'Dermatology & Skin Care',
    icon: 'Sparkles',
    description: 'Diagnosis and treatment of skin conditions, acne, hair fall, rashes, and allergies.',
    commonSymptoms: ['Acne', 'Skin Rash', 'Hair Fall', 'Eczema / Psoriasis', 'Itching', 'Mole evaluation']
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Care',
    icon: 'Bone',
    description: 'Specialized treatment for bone fractures, arthritis, spine pain, and sports injuries.',
    commonSymptoms: ['Joint Pain', 'Back Pain', 'Knee Pain', 'Fracture', 'Neck Stiffness', 'Arthritis']
  },
  {
    id: 'neurology',
    name: 'Neurology & Brain Health',
    icon: 'Brain',
    description: 'Management of headaches, migraines, stroke prevention, nerve disorders, and seizures.',
    commonSymptoms: ['Migraine', 'Severe Headache', 'Numbness / Tingling', 'Memory Loss', 'Tremors', 'Seizures']
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Child Care',
    icon: 'Baby',
    description: 'Comprehensive medical care for infants, children, and teenagers including vaccination.',
    commonSymptoms: ['Child Fever', 'Vaccination', 'Cough & Wheezing', 'Growth delay', 'Stomach ache in kids', 'Ear infection']
  },
  {
    id: 'gynecology',
    name: 'Gynecology & Obstetrics',
    icon: 'Activity',
    description: 'Women’s health, pregnancy monitoring, menstrual irregularities, and fertility support.',
    commonSymptoms: ['Irregular Periods', 'PCOD / PCOS', 'Pregnancy Checkup', 'Pelvic Pain', 'Hormonal Imbalance']
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry & Mental Health',
    icon: 'Smile',
    description: 'Compassionate care for anxiety, depression, insomnia, stress, and behavioral therapy.',
    commonSymptoms: ['Anxiety', 'Depression', 'Insomnia / Sleep Trouble', 'Panic attacks', 'Chronic Stress', 'Mood swings']
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology (Eye Care)',
    icon: 'Eye',
    description: 'Vision testing, cataract evaluation, dry eyes, eye infections, and laser surgery consultation.',
    commonSymptoms: ['Blurred Vision', 'Eye Strain', 'Redness / Irritation', 'Cataract', 'Dry Eyes', 'Vision Loss']
  },
  {
    id: 'ent',
    name: 'ENT (Ear, Nose, Throat)',
    icon: 'Ear',
    description: 'Care for sinus problems, hearing difficulties, tonsillitis, vertigo, and snoring.',
    commonSymptoms: ['Ear Pain', 'Sinus Congestion', 'Sore Throat', 'Hearing Loss', 'Tinnitus (Ringing)', 'Snoring']
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    icon: 'ShieldAlert',
    description: 'Treatment of stomach acidity, ulcers, liver health, IBS, and digestive tract disorders.',
    commonSymptoms: ['Acid Reflux / GERD', 'Severe Stomach Pain', 'Indigestion', 'Bloating', 'Constipation', 'Jaundice']
  },
  {
    id: 'oncology',
    name: 'Oncology (Cancer Care)',
    icon: 'Cross',
    description: 'Multidisciplinary diagnosis, tumor screening, chemotherapy consultation, and patient care.',
    commonSymptoms: ['Unexplained weight loss', 'Persistent lumps', 'Abnormal bleeding', 'Chronic fatigue', 'Biopsy review']
  }
];
