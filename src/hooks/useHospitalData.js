import { useState } from 'react';
import {
  SEED_PATIENTS,
  SEED_DOCTORS,
  SEED_APPOINTMENTS,
  SEED_BEDS,
  SEED_PRESCRIPTIONS,
  SEED_BILLING,
  SEED_INVENTORY,
  SEED_STAFF,
} from '../data/seedData';

export function useHospitalData() {
  const [patients, setPatients] = useState(SEED_PATIENTS);
  const [doctors, setDoctors] = useState(SEED_DOCTORS);
  const [appointments, setAppointments] = useState(SEED_APPOINTMENTS);
  const [beds, setBeds] = useState(SEED_BEDS);
  const [prescriptions, setPrescriptions] = useState(SEED_PRESCRIPTIONS);
  const [billing, setBilling] = useState(SEED_BILLING);
  const [inventory, setInventory] = useState(SEED_INVENTORY);
  const [staff, setStaff] = useState(SEED_STAFF);

  return {
    patients, setPatients,
    doctors, setDoctors,
    appointments, setAppointments,
    beds, setBeds,
    prescriptions, setPrescriptions,
    billing, setBilling,
    inventory, setInventory,
    staff, setStaff,
  };
}
