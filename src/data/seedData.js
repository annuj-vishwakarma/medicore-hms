import { today } from '../utils/helpers';

export const SEED_PATIENTS = [
  { id: 'P001', name: 'Ananya Sharma', dob: '1985-03-14', gender: 'Female', blood: 'B+', phone: '9876543210', address: '12, Rose Garden, Bhopal', allergy: 'Penicillin', emergencyContact: 'Rohan Sharma — 9876543211', registered: '2024-01-10' },
  { id: 'P002', name: 'Mohammed Iqbal', dob: '1972-07-22', gender: 'Male', blood: 'O+', phone: '9812345678', address: '45, Sector 4, Indore', allergy: 'None', emergencyContact: 'Fatima Iqbal — 9812345679', registered: '2024-02-15' },
  { id: 'P003', name: 'Priya Nair', dob: '1995-11-05', gender: 'Female', blood: 'A-', phone: '9988776655', address: '78, MG Road, Nagpur', allergy: 'Aspirin', emergencyContact: 'Suresh Nair — 9988776656', registered: '2024-03-01' },
  { id: 'P004', name: 'Vikram Patel', dob: '1960-05-30', gender: 'Male', blood: 'AB+', phone: '9765432100', address: '3, Gandhi Nagar, Pune', allergy: 'Sulfa drugs', emergencyContact: 'Meena Patel — 9765432101', registered: '2024-03-22' },
];

export const SEED_DOCTORS = [
  { id: 'D001', name: 'Dr. Kavita Rao', specialization: 'Cardiology', qualification: 'MD, DM Cardiology', phone: '9000111222', email: 'kavita@medicore.in', schedule: 'Mon-Fri 9AM-1PM', fee: 800, status: 'Available' },
  { id: 'D002', name: 'Dr. Arun Menon', specialization: 'Orthopedics', qualification: 'MS Orthopedics', phone: '9000333444', email: 'arun@medicore.in', schedule: 'Mon-Sat 10AM-2PM', fee: 700, status: 'Available' },
  { id: 'D003', name: 'Dr. Sunita Joshi', specialization: 'Pediatrics', qualification: 'MD Pediatrics', phone: '9000555666', email: 'sunita@medicore.in', schedule: 'Tue-Sat 8AM-12PM', fee: 600, status: 'On Leave' },
  { id: 'D004', name: 'Dr. Rahul Verma', specialization: 'General Medicine', qualification: 'MBBS, MD Medicine', phone: '9000777888', email: 'rahul@medicore.in', schedule: 'Mon-Fri 4PM-8PM', fee: 500, status: 'Available' },
];

export const SEED_APPOINTMENTS = [
  { id: 'A001', patientId: 'P001', doctorId: 'D001', date: today(), time: '10:00', reason: 'Chest pain evaluation', status: 'Confirmed', notes: '' },
  { id: 'A002', patientId: 'P002', doctorId: 'D004', date: today(), time: '11:30', reason: 'Fever & cough', status: 'Waiting', notes: '' },
  { id: 'A003', patientId: 'P003', doctorId: 'D002', date: today(), time: '14:00', reason: 'Knee pain follow-up', status: 'Completed', notes: 'X-ray ordered' },
  { id: 'A004', patientId: 'P004', doctorId: 'D001', date: today(), time: '15:30', reason: 'Hypertension review', status: 'Confirmed', notes: '' },
];

export const SEED_BEDS = Array.from({ length: 30 }, (_, i) => {
  const ward = i < 8 ? 'General' : i < 16 ? 'ICU' : i < 22 ? 'Pediatric' : 'Private';
  const occupiedIndexes = [0, 3, 5, 9, 14, 18, 22, 25];
  const patientMap = ['P001', 'P002', 'P003', 'P004', 'P001', 'P002', 'P003', 'P004'];
  const isOccupied = occupiedIndexes.includes(i);
  const occIdx = occupiedIndexes.indexOf(i);
  return {
    id: `B${String(i + 1).padStart(3, '0')}`,
    ward,
    status: isOccupied ? 'Occupied' : 'Available',
    patientId: isOccupied ? patientMap[occIdx] : null,
    admitDate: isOccupied ? today() : null,
  };
});

export const SEED_PRESCRIPTIONS = [
  {
    id: 'RX001',
    patientId: 'P001',
    doctorId: 'D001',
    date: today(),
    diagnosis: 'Hypertension Stage 1',
    medicines: [
      { name: 'Amlodipine 5mg', dosage: '1-0-0', duration: '30 days', instructions: 'After food' },
      { name: 'Aspirin 75mg', dosage: '0-0-1', duration: '30 days', instructions: 'After dinner' },
    ],
    notes: 'Low salt diet. Regular BP monitoring.',
    followUp: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
  },
];

export const SEED_BILLING = [
  {
    id: 'INV001',
    patientId: 'P001',
    date: today(),
    items: [
      { desc: 'Consultation – Dr. Kavita Rao', amount: 800 },
      { desc: 'ECG', amount: 350 },
      { desc: 'Medicines', amount: 420 },
    ],
    discount: 0,
    paid: true,
    payMode: 'UPI',
  },
  {
    id: 'INV002',
    patientId: 'P002',
    date: today(),
    items: [
      { desc: 'Consultation – Dr. Rahul Verma', amount: 500 },
      { desc: 'Blood Test CBC', amount: 250 },
    ],
    discount: 50,
    paid: false,
    payMode: '',
  },
];

export const SEED_INVENTORY = [
  { id: 'INV_I001', name: 'Paracetamol 500mg', category: 'Medicine', qty: 1200, unit: 'Tablets', minQty: 200, supplier: 'Cipla Ltd', expiry: '2026-08-01', costPerUnit: 0.5 },
  { id: 'INV_I002', name: 'Amoxicillin 250mg', category: 'Medicine', qty: 85, unit: 'Capsules', minQty: 100, supplier: 'Sun Pharma', expiry: '2026-03-15', costPerUnit: 2.5 },
  { id: 'INV_I003', name: 'Surgical Gloves (L)', category: 'Consumable', qty: 500, unit: 'Pairs', minQty: 100, supplier: 'Hindustan Syringes', expiry: '2027-01-01', costPerUnit: 8 },
  { id: 'INV_I004', name: 'IV Fluids NS 500ml', category: 'Consumable', qty: 45, unit: 'Bottles', minQty: 50, supplier: 'Fresenius Kabi', expiry: '2025-12-01', costPerUnit: 35 },
  { id: 'INV_I005', name: 'Digital BP Monitor', category: 'Equipment', qty: 12, unit: 'Units', minQty: 3, supplier: 'Omron India', expiry: 'N/A', costPerUnit: 1800 },
];

export const SEED_STAFF = [
  { id: 'S001', name: 'Lata Krishnan', role: 'Head Nurse', dept: 'ICU', phone: '9111222333', shift: 'Morning', status: 'Active', joinDate: '2020-06-15' },
  { id: 'S002', name: 'Ravi Kumar', role: 'Lab Technician', dept: 'Pathology', phone: '9222333444', shift: 'Morning', status: 'Active', joinDate: '2019-03-01' },
  { id: 'S003', name: 'Deepa Pillai', role: 'Receptionist', dept: 'Admin', phone: '9333444555', shift: 'Morning', status: 'Active', joinDate: '2021-09-10' },
  { id: 'S004', name: 'Arjun Singh', role: 'Ambulance Driver', dept: 'Emergency', phone: '9444555666', shift: 'Night', status: 'Active', joinDate: '2022-01-20' },
];
