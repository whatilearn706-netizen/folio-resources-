# CarePlus+ | Doctor Discovery, Hospital Timings & Slot Allotment Network

**CarePlus+** is a modern healthcare web application designed to help patients discover and book verified doctors for any health condition. It provides transparent details including doctor weekly schedules, hospital affiliations and room allotments, authentic patient reviews, consultation fees (clinic vs video), and instant digital queue tokens.

---

## 🌟 Key Features

### 1. Doctor Discovery for Any Health Problem
- **Smart Symptom-to-Specialist Engine**: Search by symptoms (e.g., *"chest pain"*, *"skin rash"*, *"migraine"*, *"fever"*, *"knee pain"*) or specialties to instantly find matching certified physicians.
- **Interactive Symptom Guide**: Step-by-step triage guide that maps organ systems and daily discomforts to the right medical department.

### 2. Comprehensive Doctor Profile & Timings
- **Weekly OPD Schedules**: View morning, afternoon, and evening session timings, consulting days, and next available slots.
- **Hospital Affiliations & Room Allotment**: Complete transparency on which hospital(s) the doctor is serving, including specific OPD rooms/cabins (e.g., *OPD Suite 304, 3rd Floor*).
- **Qualifications & Experience**: Verified badges, board certifications (MBBS, MD, FRCS), years of practice, and spoken languages.

### 3. Patient Reviews & Ratings
- Verified patient ratings with specific wait-time indicators (`< 10 mins`, `15 mins`, etc.) and treatment outcomes (`Excellent`, `Good`).
- In-app **Write a Review** feature allowing patients to submit ratings and feedback, dynamically updating doctor scorecards.

### 4. Interactive Allotment & Slot Booking Workflow
- **Date & Slot Selector**: Browse today and upcoming days with real-time slot availability.
- **Consultation Modes**: Choose between **In-Person Hospital Visit** and **HD Teleconsultation**.
- **Digital Allotment Token Pass**: Instant generation of an official appointment slip with unique token code (e.g., `CP-CAR-408`), hospital room allotment, arrival instructions, and print/download capability.

### 5. My Appointments & Hospital Hub
- **Appointment Manager**: View active, scheduled, and past visits; access video consultation rooms; or cancel bookings.
- **Hospital Directory**: Explore partnered multi-speciality hospitals, emergency bed capacities, trauma helplines, and available facilities.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation & Running Locally

1. **Clone or open the project folder**:
   ```bash
   cd /Users/velith.exe/Downloads/folio-resources
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run Automated Test Suite**:
   ```bash
   npx vitest run
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🏗️ Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Plus Jakarta Sans typography
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + JSDOM
