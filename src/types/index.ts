export type Role = 'admin' | 'doctor' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password?: string; // Simpan plain text (untuk demo saja)
}

export interface Doctor extends User {
  specialty: string;
  schedule: string[]; // e.g., ["09:00", "10:00"]
}

export interface Reservation {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  symptoms: string;
  status: 'pending' | 'completed' | 'medicine_ready';
  prescription?: Prescription;
}

export interface Prescription {
  analysis: string; // Hasil analisa AI
  medicines: string[];
  pickupTime: string; // Estimasi waktu ambil
}