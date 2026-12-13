import React from 'react';
import { 
  X, 
  HelpCircle, 
  ArrowRight, 
  Heart, 
  Brain, 
  Sparkles, 
  Bone, 
  Baby, 
  Eye, 
  Activity, 
  Ear, 
  ShieldAlert,
  Stethoscope
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { SpecialtyId } from '../../types/doctor';

interface SymptomGroup {
  name: string;
  specialtyId: SpecialtyId;
  specialtyTitle: string;
  icon: React.ReactNode;
  symptoms: string[];
}

const SYMPTOM_GROUPS: SymptomGroup[] = [
  {
    name: 'General & Flu Symptoms',
    specialtyId: 'general-medicine',
    specialtyTitle: 'General Physician',
    icon: <Stethoscope className="w-5 h-5 text-emerald-600" />,
    symptoms: ['Fever & Chills', 'Persistent Cough & Cold', 'Body Weakness', 'High Blood Pressure Check', 'Diabetes Routine']
  },
  {
    name: 'Heart & Chest Discomfort',
    specialtyId: 'cardiology',
    specialtyTitle: 'Cardiologist',
    icon: <Heart className="w-5 h-5 text-red-600" />,
    symptoms: ['Chest Tightness', 'Shortness of Breath', 'Irregular Heartbeat (Palpitations)', 'Sudden Dizziness', 'High Cholesterol']
  },
  {
    name: 'Skin, Hair & Allergies',
    specialtyId: 'dermatology',
    specialtyTitle: 'Dermatologist',
    icon: <Sparkles className="w-5 h-5 text-purple-600" />,
    symptoms: ['Severe Acne', 'Red Itchy Skin Rash', 'Eczema / Psoriasis Flare-up', 'Excessive Hair Fall', 'Fungal Skin Infections']
  },
  {
    name: 'Bones, Joints & Spine',
    specialtyId: 'orthopedics',
    specialtyTitle: 'Orthopedic Surgeon',
    icon: <Bone className="w-5 h-5 text-blue-600" />,
    symptoms: ['Knee Pain / Difficulty Walking', 'Lower Back Pain', 'Fracture / Sprain', 'Joint Stiffness (Arthritis)', 'Neck Pain']
  },
  {
    name: 'Brain, Nerves & Sleep',
    specialtyId: 'neurology',
    specialtyTitle: 'Neurologist',
    icon: <Brain className="w-5 h-5 text-indigo-600" />,
    symptoms: ['Severe Migraine & Headaches', 'Hand / Leg Numbness or Tingling', 'Memory Confusion', 'Tremors or Shaking']
  },
  {
    name: 'Infants & Children',
    specialtyId: 'pediatrics',
    specialtyTitle: 'Pediatrician',
    icon: <Baby className="w-5 h-5 text-pink-600" />,
    symptoms: ['Infant High Fever', 'Child Vaccination Schedule', 'Wheezing / Chest Congestion', 'Stomach Cramps in Kids']
  },
  {
    name: 'Women’s Health & Pregnancy',
    specialtyId: 'gynecology',
    specialtyTitle: 'Gynecologist',
    icon: <Activity className="w-5 h-5 text-rose-600" />,
    symptoms: ['Irregular Periods / PCOD', 'Pregnancy Checkups & Ultrasounds', 'Severe Pelvic Cramping', 'Hormonal Imbalance']
  },
  {
    name: 'Eyes & Vision',
    specialtyId: 'ophthalmology',
    specialtyTitle: 'Eye Specialist (Ophthalmologist)',
    icon: <Eye className="w-5 h-5 text-cyan-600" />,
    symptoms: ['Blurry Vision', 'Eye Strain from Screens', 'Redness / Watery Discharge', 'Cataract Assessment']
  },
  {
    name: 'Ear, Nose & Throat (ENT)',
    specialtyId: 'ent',
    specialtyTitle: 'ENT Specialist',
    icon: <Ear className="w-5 h-5 text-amber-600" />,
    symptoms: ['Ear Pain & Blockage', 'Chronic Sinus Congestion', 'Persistent Sore Throat', 'Hearing Difficulty or Ringing']
  },
  {
    name: 'Stomach & Digestion',
    specialtyId: 'gastroenterology',
    specialtyTitle: 'Gastroenterologist',
    icon: <ShieldAlert className="w-5 h-5 text-orange-600" />,
    symptoms: ['Severe Acidity / GERD Heartburn', 'Frequent Bloating & Gas', 'Sharp Abdominal Pain', 'Chronic Constipation']
  }
];

export const SymptomCheckerModal: React.FC = () => {
  const { isSymptomCheckerOpen, closeSymptomChecker } = useAppointment();
  const { setSelectedSpecialty, setActiveSymptom } = useDoctorFilter();

  if (!isSymptomCheckerOpen) return null;

  const selectGroup = (group: SymptomGroup) => {
    setSelectedSpecialty(group.specialtyId);
    setActiveSymptom(null);
    closeSymptomChecker();

    setTimeout(() => {
      const section = document.getElementById('doctors-section');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-brand-50 to-teal-50 border-b border-slate-200 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-brand-600 text-white rounded-xl shadow-md shadow-brand-500/20">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Health Problem & Symptom Guide
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Select what symptoms you or your family member are experiencing to route to the correct specialist.
              </p>
            </div>
          </div>
          <button
            onClick={closeSymptomChecker}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SYMPTOM_GROUPS.map((group) => (
              <div
                key={group.specialtyId}
                onClick={() => selectGroup(group)}
                className="group p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:shadow-md hover:bg-brand-50/20 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                      <div className="p-2 bg-slate-100 group-hover:bg-brand-100 rounded-lg transition-colors">
                        {group.icon}
                      </div>
                      <span className="text-sm">{group.name}</span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 group-hover:bg-brand-600 group-hover:text-white rounded-md text-slate-700 transition-colors">
                      {group.specialtyTitle}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {group.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md border border-slate-200/60"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-600 group-hover:text-brand-700">
                  <span>View Doctors for this condition</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
          <span>Need immediate emergency support? Call 1-800-555-0199</span>
          <button
            onClick={closeSymptomChecker}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
