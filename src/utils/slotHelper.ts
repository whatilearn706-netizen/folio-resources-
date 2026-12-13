import { DoctorSlot } from '../types/doctor';

export interface DayOption {
  dateString: string; // YYYY-MM-DD
  dayName: string; // "Mon", "Tue"
  dayNumber: number; // 14
  monthName: string; // "Nov"
  isToday: boolean;
}

export function getUpcomingDays(count: number = 7): DayOption[] {
  const days: DayOption[] = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    days.push({
      dateString,
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      monthName: d.toLocaleDateString('en-US', { month: 'short' }),
      isToday: i === 0,
    });
  }

  return days;
}

export function generateSlotsForDoctor(
  _doctorId: string,
  hospitalId: string,
  hospitalName: string,
  dateString: string
): DoctorSlot[] {
  // Generate realistic morning, afternoon, evening slots in IST
  const morningTimes = ['09:00 AM IST', '09:30 AM IST', '10:00 AM IST', '10:30 AM IST', '11:15 AM IST', '11:45 AM IST'];
  const afternoonTimes = ['01:00 PM IST', '01:30 PM IST', '02:00 PM IST', '02:30 PM IST', '03:15 PM IST'];
  const eveningTimes = ['05:00 PM IST', '05:30 PM IST', '06:00 PM IST', '06:30 PM IST', '07:15 PM IST', '07:45 PM IST'];

  const slots: DoctorSlot[] = [];
  let tokenCounter = 1;

  // Use dateString + doctorId simple hash for deterministic availability
  const seed = (dateString + _doctorId).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  morningTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 7) % 5 !== 0;
    slots.push({
      id: `${dateString}-m-${idx}`,
      date: dateString,
      time,
      period: 'Morning',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  afternoonTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 11) % 4 !== 0;
    slots.push({
      id: `${dateString}-a-${idx}`,
      date: dateString,
      time,
      period: 'Afternoon',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  eveningTimes.forEach((time, idx) => {
    const isAvailable = (seed + idx * 13) % 3 !== 0;
    slots.push({
      id: `${dateString}-e-${idx}`,
      date: dateString,
      time,
      period: 'Evening',
      isAvailable,
      hospitalId,
      hospitalName,
      tokenNumber: tokenCounter++,
    });
  });

  return slots;
}
