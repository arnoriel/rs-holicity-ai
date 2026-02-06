import type { User, Doctor } from '../types';

export const INITIAL_USERS: User[] = [
  { id: 'admin-1', name: 'Admin Utama', email: 'admin@hospital.com', role: 'admin', password: '123' },
];

export const INITIAL_DOCTORS: Doctor[] = [
  { id: 'doc-1', name: 'Dr. Strange', email: 'strange@hospital.com', role: 'doctor', specialty: 'Bedah Syaraf', schedule: ['09:00', '10:00', '13:00'], password: '123' },
  { id: 'doc-2', name: 'Dr. House', email: 'house@hospital.com', role: 'doctor', specialty: 'Penyakit Dalam', schedule: ['11:00', '14:00', '15:00'], password: '123' },
];