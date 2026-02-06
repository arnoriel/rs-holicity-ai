// /Users/azriel/Project/rumah-sakit/src/pages/admin/AdminDashboard.tsx

import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { useHospital } from '../../context/HospitalContext';
// Tambahkan import ikon baru: Pencil, Trash2, X, RefreshCw
import { UserPlus, Users, Stethoscope, Mail, Lock, User, Briefcase, Pencil, Trash2, X, RefreshCw } from 'lucide-react';

export default function AdminDashboard() {
  const { 
    users, 
    doctors, 
    createDoctor, 
    updateDoctor, 
    deleteDoctor, 
    deleteUser 
  } = useHospital();
  
  // State Form
  const [docName, setDocName] = useState('');
  const [docEmail, setDocEmail] = useState('');
  const [docSpec, setDocSpec] = useState('');
  const [docPass, setDocPass] = useState('');

  // State Editing Mode
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Reset Form ke kondisi awal
  const resetForm = () => {
    setDocName(''); 
    setDocEmail(''); 
    setDocSpec(''); 
    setDocPass('');
    setIsEditing(false);
    setEditId(null);
  };

  // Handle Create atau Update
  const handleSubmitDoctor = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditing && editId) {
      // --- LOGIC UPDATE ---
      updateDoctor(editId, {
        name: docName,
        email: docEmail,
        specialty: docSpec,
        // Update password hanya jika diisi (opsional logic)
        ...(docPass ? { password: docPass } : {}) 
      });
      alert('Data dokter berhasil diperbarui!');
    } else {
      // --- LOGIC CREATE ---
      const newDoc = {
        id: `doc-${Date.now()}`,
        name: docName,
        email: docEmail,
        role: 'doctor' as const,
        specialty: docSpec,
        schedule: ['09:00', '11:00', '13:00', '15:00'], // Default schedule
        password: docPass
      };
      // @ts-ignore
      createDoctor(newDoc);
      alert('Dokter berhasil ditambahkan!');
    }
    
    resetForm();
  };

  // Handle Klik Tombol Edit
  const handleEditClick = (doctor: any) => {
    setIsEditing(true);
    setEditId(doctor.id);
    setDocName(doctor.name);
    setDocEmail(doctor.email);
    setDocSpec(doctor.specialty);
    setDocPass(doctor.password); // Pre-fill password (hati-hati di production)
    
    // Scroll ke form di atas
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Klik Tombol Delete Dokter
  const handleDeleteDoctorClick = (id: string, name: string) => {
    if (window.confirm(`Yakin ingin menghapus dokter ${name}?`)) {
      deleteDoctor(id);
    }
  };

  // Handle Klik Tombol Delete User
  const handleDeleteUserClick = (id: string, name: string) => {
    if (window.confirm(`Yakin ingin menghapus pasien ${name}?`)) {
      deleteUser(id);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Stats */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
           <div>
              <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
              <p className="text-slate-500">Kelola master data pengguna dan tenaga medis.</p>
           </div>
           <div className="flex gap-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-2">
                 <Users size={16} className="text-blue-500"/>
                 <span className="font-bold text-slate-700">{users.filter(u=>u.role==='user').length}</span> <span className="text-xs text-slate-500">Pasien</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-2">
                 <Stethoscope size={16} className="text-purple-500"/>
                 <span className="font-bold text-slate-700">{doctors.length}</span> <span className="text-xs text-slate-500">Dokter</span>
              </div>
           </div>
        </div>

        {/* Form Doctor Card (Create & Edit Mode) */}
        <div className={`bg-white rounded-xl shadow-sm border ${isEditing ? 'border-yellow-400 ring-2 ring-yellow-100' : 'border-slate-200'} overflow-hidden transition-all duration-300`}>
          <div className={`px-6 py-4 border-b border-slate-200 ${isEditing ? 'bg-gradient-to-r from-yellow-600 to-orange-600' : 'bg-gradient-to-r from-slate-800 to-slate-900'}`}>
             <h2 className="text-white font-bold flex items-center justify-between">
               <span className="flex items-center gap-2">
                 {isEditing ? <Pencil size={20} className="text-white" /> : <UserPlus size={20} className="text-blue-400" />} 
                 {isEditing ? 'Edit Data Dokter' : 'Registrasi Dokter Baru'}
               </span>
               {isEditing && (
                 <button onClick={resetForm} className="text-xs bg-white/20 hover:bg-white/30 text-white px-2 py-1 rounded flex items-center gap-1 transition">
                    <X size={14}/> Batal Edit
                 </button>
               )}
             </h2>
          </div>
          
          <div className="p-6">
            <form onSubmit={handleSubmitDoctor} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="space-y-1">
                 <label className="text-xs font-semibold text-slate-500 uppercase">Nama Lengkap</label>
                 <div className="relative">
                    <User size={16} className="absolute left-3 top-3 text-slate-400"/>
                    <input placeholder="dr. Fulan" value={docName} onChange={e=>setDocName(e.target.value)} className="w-full border border-slate-200 pl-10 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required/>
                 </div>
              </div>
              <div className="space-y-1">
                 <label className="text-xs font-semibold text-slate-500 uppercase">Email</label>
                 <div className="relative">
                    <Mail size={16} className="absolute left-3 top-3 text-slate-400"/>
                    <input type="email" placeholder="email@rs.com" value={docEmail} onChange={e=>setDocEmail(e.target.value)} className="w-full border border-slate-200 pl-10 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required/>
                 </div>
              </div>
              <div className="space-y-1">
                 <label className="text-xs font-semibold text-slate-500 uppercase">Spesialisasi</label>
                 <div className="relative">
                    <Briefcase size={16} className="absolute left-3 top-3 text-slate-400"/>
                    <input placeholder="Jantung" value={docSpec} onChange={e=>setDocSpec(e.target.value)} className="w-full border border-slate-200 pl-10 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required/>
                 </div>
              </div>
              <div className="space-y-1">
                 <label className="text-xs font-semibold text-slate-500 uppercase">Password</label>
                 <div className="relative">
                    <Lock size={16} className="absolute left-3 top-3 text-slate-400"/>
                    <input type="text" placeholder="*****" value={docPass} onChange={e=>setDocPass(e.target.value)} className="w-full border border-slate-200 pl-10 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required={!isEditing} />
                 </div>
              </div>
              
              {isEditing ? (
                  <button type="submit" className="bg-yellow-500 text-white p-2.5 rounded-lg hover:bg-yellow-600 font-bold transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2">
                    <RefreshCw size={18}/> Update
                  </button>
              ) : (
                  <button type="submit" className="bg-blue-600 text-white p-2.5 rounded-lg hover:bg-blue-700 font-bold transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2">
                    <UserPlus size={18}/> Tambah
                  </button>
              )}
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* List Doctors Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
               <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2"><Stethoscope className="text-purple-500" size={20}/> Data Dokter</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Nama & Spesialis</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctors.map(d => (
                    <tr key={d.id} className={`transition-colors ${isEditing && editId === d.id ? 'bg-yellow-50' : 'bg-white hover:bg-slate-50'}`}>
                      <td className="px-4 py-4">
                        <div className="font-medium text-slate-900">{d.name}</div>
                        <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{d.specialty}</span>
                      </td>
                      <td className="px-4 py-4">{d.email}</td>
                      <td className="px-4 py-4">
                        <div className="flex justify-center gap-2">
                           <button 
                             onClick={() => handleEditClick(d)}
                             className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition" title="Edit">
                             <Pencil size={16} />
                           </button>
                           <button 
                             onClick={() => handleDeleteDoctorClick(d.id, d.name)}
                             className="p-1.5 text-red-600 hover:bg-red-50 rounded transition" title="Hapus">
                             <Trash2 size={16} />
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {doctors.length === 0 && (
                    <tr><td colSpan={3} className="text-center py-4">Belum ada data dokter.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* List Users/Patients Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
               <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2"><Users className="text-blue-500" size={20}/> Data Pasien</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Nama</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.filter(u => u.role === 'user').map(u => (
                    <tr key={u.id} className="bg-white hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 font-medium text-slate-900">{u.name}</td>
                      <td className="px-4 py-4">{u.email}</td>
                      <td className="px-4 py-4">
                        <div className="flex justify-center gap-2">
                           <button 
                             onClick={() => handleDeleteUserClick(u.id, u.name)}
                             className="p-1.5 text-red-600 hover:bg-red-50 rounded transition" title="Hapus Pasien">
                             <Trash2 size={16} />
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.filter(u=>u.role === 'user').length === 0 && (
                    <tr><td colSpan={3} className="text-center py-4">Belum ada data pasien.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
