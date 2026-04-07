import type { Prescription } from '../models/prescription.model';

const PRESCRIPTIONS_DATA: ReadonlyArray<Prescription> = [
  { id: 1,  name: 'Amoxicillin',         dosage: '500mg',  doctor: 'Dr. Sarah Chen',  date: '2024-12-01', price: 12.99, category: 'Antibiotic' },
  { id: 2,  name: 'Lisinopril',          dosage: '10mg',   doctor: 'Dr. James Park',  date: '2024-12-03', price: 8.49,  category: 'Hypertension' },
  { id: 3,  name: 'Metformin',           dosage: '850mg',  doctor: 'Dr. Lisa Wong',   date: '2024-12-05', price: 6.79,  category: 'Diabetes' },
  { id: 4,  name: 'Atorvastatin',        dosage: '20mg',   doctor: 'Dr. Mark Davis',  date: '2024-12-06', price: 15.99, category: 'Cholesterol' },
  { id: 5,  name: 'Omeprazole',          dosage: '20mg',   doctor: 'Dr. Sarah Chen',  date: '2024-12-07', price: 9.49,  category: 'Gastro' },
  { id: 6,  name: 'Sertraline',          dosage: '50mg',   doctor: 'Dr. Amy Patel',   date: '2024-12-08', price: 18.99, category: 'Antidepressant' },
  { id: 7,  name: 'Amlodipine',          dosage: '5mg',    doctor: 'Dr. James Park',  date: '2024-12-09', price: 7.29,  category: 'Hypertension' },
  { id: 8,  name: 'Levothyroxine',       dosage: '100mcg', doctor: 'Dr. Lisa Wong',   date: '2024-12-10', price: 11.49, category: 'Thyroid' },
  { id: 9,  name: 'Albuterol',           dosage: '90mcg',  doctor: 'Dr. Mark Davis',  date: '2024-12-11', price: 22.99, category: 'Respiratory' },
  { id: 10, name: 'Gabapentin',          dosage: '300mg',  doctor: 'Dr. Amy Patel',   date: '2024-12-12', price: 14.59, category: 'Neuropathy' },
  { id: 11, name: 'Hydrochlorothiazide', dosage: '25mg',   doctor: 'Dr. Sarah Chen',  date: '2024-12-13', price: 5.99,  category: 'Diuretic' },
  { id: 12, name: 'Azithromycin',        dosage: '250mg',  doctor: 'Dr. James Park',  date: '2024-12-14', price: 16.79, category: 'Antibiotic' },
  { id: 13, name: 'Pantoprazole',        dosage: '40mg',   doctor: 'Dr. Lisa Wong',   date: '2024-12-15', price: 10.99, category: 'Gastro' },
  { id: 14, name: 'Clopidogrel',         dosage: '75mg',   doctor: 'Dr. Mark Davis',  date: '2024-12-16', price: 19.49, category: 'Blood Thinner' },
  { id: 15, name: 'Duloxetine',          dosage: '60mg',   doctor: 'Dr. Amy Patel',   date: '2024-12-17', price: 24.99, category: 'Antidepressant' },
  { id: 16, name: 'Rosuvastatin',        dosage: '10mg',   doctor: 'Dr. Sarah Chen',  date: '2024-12-18', price: 17.29, category: 'Cholesterol' },
  { id: 17, name: 'Montelukast',         dosage: '10mg',   doctor: 'Dr. James Park',  date: '2024-12-19', price: 13.49, category: 'Respiratory' },
  { id: 18, name: 'Metoprolol',          dosage: '50mg',   doctor: 'Dr. Lisa Wong',   date: '2024-12-20', price: 8.99,  category: 'Hypertension' },
];

export const getPrescriptions = (): ReadonlyArray<Prescription> => PRESCRIPTIONS_DATA;
