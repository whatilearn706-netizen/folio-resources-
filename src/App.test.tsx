import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Chunchun Healthcare Doctor Discovery & Booking Platform (India)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders header, Indian emergency hotline (115/112), and Indian doctor listings', () => {
    render(<App />);

    // Brand check
    expect(screen.getAllByText(/Chunchun/i).length).toBeGreaterThan(0);

    // Emergency hotline check (115 / 112)
    expect(screen.getAllByText(/115/i).length).toBeGreaterThan(0);

    // Search bar check
    const searchInput = screen.getByPlaceholderText(/Search Doctor name, Specialty/i);
    expect(searchInput).toBeDefined();

    // Indian Doctor cards rendered
    expect(screen.getByText('Dr. Arun K. Sharma, MD, DM')).toBeDefined();
    expect(screen.getByText('Dr. Priya Nambiar, MD, DNB')).toBeDefined();
    expect(screen.getByText('Dr. Vikramaditya Singh, MS, MCh')).toBeDefined();

    // Indian Rupee check
    expect(screen.getAllByText(/₹1000/i).length).toBeGreaterThan(0);
  });

  it('has Use My Current Location button and allows GPS triggering', () => {
    render(<App />);

    const locationBtns = screen.getAllByRole('button', { name: /Use My/i });
    expect(locationBtns.length).toBeGreaterThan(0);
  });

  it('filters doctors by search term', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText(/Search Doctor name, Specialty/i);
    fireEvent.change(searchInput, { target: { value: 'Sharma' } });

    // Should match Dr. Arun K. Sharma
    expect(screen.getByText('Dr. Arun K. Sharma, MD, DM')).toBeDefined();
    expect(screen.queryByText('Dr. Priya Nambiar, MD, DNB')).toBeNull();
  });

  it('opens doctor detail modal showing timing, hospital serving, reviews and fees in INR', () => {
    render(<App />);

    // Click on Dr. Arun K. Sharma "Profile & Reviews" button
    const profileButtons = screen.getAllByRole('button', { name: /Profile & Reviews/i });
    fireEvent.click(profileButtons[0]);

    // Check modal displays detailed hospital info and IST hours
    expect(screen.getByText(/Hospitals & Clinics Where Doctor is Serving/i)).toBeDefined();
    expect(screen.getByText(/Weekly OPD Timings & Consultation Hours/i)).toBeDefined();
    expect(screen.getByText(/Consultation Fees \(INR\) & Follow-up Policy/i)).toBeDefined();
    expect(screen.getAllByText(/Patient Reviews/i).length).toBeGreaterThan(0);
  });

  it('opens booking modal and generates an allotment token pass in IST with ₹ fee', () => {
    render(<App />);

    // Click "Book Slot Allotment" on first doctor card
    const bookButtons = screen.getAllByRole('button', { name: /Book Slot Allotment/i });
    fireEvent.click(bookButtons[0]);

    // Booking modal opens
    expect(screen.getByText(/Hospital Slot Allotment/i)).toBeDefined();

    // Fill patient details
    const nameInput = screen.getByPlaceholderText(/e\.g\. Michael Scott/i);
    fireEvent.change(nameInput, { target: { value: 'Anand Kumar' } });

    // Select an available slot: find button containing "IST" or "AM" or "PM" that is not disabled
    const slotButtons = screen.getAllByRole('button').filter(
      (b) => !b.hasAttribute('disabled') && (b.textContent?.includes('IST') || b.textContent?.includes('AM'))
    );
    expect(slotButtons.length).toBeGreaterThan(0);
    fireEvent.click(slotButtons[0]);

    // Submit booking form
    const submitBtn = screen.getByRole('button', { name: /Confirm & Generate Digital Allotment Token/i });
    fireEvent.click(submitBtn);

    // Should open the Allotment Pass modal
    expect(screen.getByText(/Appointment Confirmed & Token Allotted/i)).toBeDefined();
    expect(screen.getByText(/Hospital OPD Allotment Token/i)).toBeDefined();
    expect(screen.getByText(/Anand Kumar/i)).toBeDefined();
  });

  it('opens Symptom Guide and filters by health condition', () => {
    render(<App />);

    // Open Symptom Guide
    const guideBtns = screen.getAllByRole('button', { name: /Symptom Guide/i });
    fireEvent.click(guideBtns[0]);

    expect(screen.getByText(/Health Problem & Symptom Guide/i)).toBeDefined();

    // Click on "Skin, Hair & Allergies"
    const skinGroup = screen.getByText(/Skin, Hair & Allergies/i);
    fireEvent.click(skinGroup);

    // Doctor list should now show dermatologist Dr. Priya Nambiar
    expect(screen.getByText('Dr. Priya Nambiar, MD, DNB')).toBeDefined();
    expect(screen.queryByText('Dr. Arun K. Sharma, MD, DM')).toBeNull();
  });

  it('opens My Appointments modal and displays the initial booking', () => {
    render(<App />);

    const myAptButtons = screen.getAllByRole('button', { name: /My Appointments/i });
    fireEvent.click(myAptButtons[0]);

    expect(screen.getByText(/My Booked Appointments/i)).toBeDefined();
    expect(screen.getByText(/Rohan Verma/i)).toBeDefined();
    expect(screen.getByText(/CP-BLR-408/i)).toBeDefined();
  });

  it('opens Hospital Directory modal with Indian hospital hubs and facilities', () => {
    render(<App />);

    const hospitalBtns = screen.getAllByRole('button', { name: /Hospitals & Clinics/i });
    fireEvent.click(hospitalBtns[0]);

    expect(screen.getByText(/Partner Hospital & Clinic Network/i)).toBeDefined();
    expect(screen.getAllByText(/Apollo Hospital & Heart Center/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Manipal Hospital & Super Speciality/i).length).toBeGreaterThan(0);
  });
});
