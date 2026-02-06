// /Users/azriel/Project/rumah-sakit/src/context/HospitalContext.tsx

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Doctor, Reservation } from '../types';
import { INITIAL_USERS, INITIAL_DOCTORS } from '../data/users';

interface HospitalContextType {
  currentUser: User | null;
  users: User[];
  doctors: Doctor[];
  reservations: Reservation[];
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, pass: string) => void;
  addReservation: (res: Reservation) => void;
  updateReservation: (id: string, data: Partial<Reservation>) => void;
  
  // --- CRUD TAMBAHAN ---
  createDoctor: (doc: Doctor) => void;
  updateDoctor: (id: string, data: Partial<Doctor>) => void; // Update Dokter
  deleteDoctor: (id: string) => void; // Delete Dokter
  updateUser: (id: string, data: Partial<User>) => void; // Update User
  deleteUser: (id: string) => void; // Delete User
}

const HospitalContext = createContext<HospitalContextType | undefined>(undefined);

export const HospitalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [users, setUsers] = useState<User[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const storedDocs = JSON.parse(localStorage.getItem('doctors') || '[]');
    const storedRes = JSON.parse(localStorage.getItem('reservations') || '[]');
    
    setUsers(storedUsers.length ? storedUsers : INITIAL_USERS);
    setDoctors(storedDocs.length ? storedDocs : INITIAL_DOCTORS);
    setReservations(storedRes);
  }, []);

  useEffect(() => {
    if(users.length) localStorage.setItem('users', JSON.stringify(users));
    if(doctors.length) localStorage.setItem('doctors', JSON.stringify(doctors));
    if(reservations.length) localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [users, doctors, reservations]);

  const login = (email: string, pass: string) => {
    const foundUser = users.find(u => u.email === email && u.password === pass);
    const foundDoc = doctors.find(d => d.email === email && d.password === pass);
    
    if (foundUser) { 
      setCurrentUser(foundUser); 
      localStorage.setItem('currentUser', JSON.stringify(foundUser)); 
      return true; 
    }
    if (foundDoc) { 
      setCurrentUser(foundDoc); 
      localStorage.setItem('currentUser', JSON.stringify(foundDoc)); 
      return true; 
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser'); 
    window.location.href = '/'; 
  };

  const register = (name: string, email: string, pass: string) => {
    const newUser: User = { id: `u-${Date.now()}`, name, email, role: 'user', password: pass };
    setUsers([...users, newUser]);
  };

  const addReservation = (res: Reservation) => {
    setReservations(prev => [...prev, res]);
  };

  const updateReservation = (id: string, data: Partial<Reservation>) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, ...data } : r));
  };
  
  const createDoctor = (doc: Doctor) => {
      setDoctors(prev => [...prev, doc]);
  };

  // --- IMPLEMENTASI BARU ---

  const updateDoctor = (id: string, data: Partial<Doctor>) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...data } : d));
  };

  const deleteDoctor = (id: string) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
  };

  const updateUser = (id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <HospitalContext.Provider value={{ 
      currentUser, users, doctors, reservations, 
      login, logout, register, addReservation, updateReservation, 
      createDoctor, updateDoctor, deleteDoctor, updateUser, deleteUser 
    }}>
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospital = () => {
  const context = useContext(HospitalContext);
  if (!context) throw new Error("useHospital must be used within HospitalProvider");
  return context;
};
