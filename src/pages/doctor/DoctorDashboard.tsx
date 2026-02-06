import Layout from '../../components/Layout';
import LaboratoryAI from './LaboratoryAI';
import { Stethoscope, Users, Clock, ClipboardCheck } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export default function DoctorDashboard() {
  const { currentUser, reservations } = useHospital();
  
  // Hitung statistik dokter
  const myPatients = reservations.filter(r => r.doctorId === currentUser?.id);
  const pending = myPatients.filter(r => r.status === 'pending').length;
  const completed = myPatients.filter(r => r.status === 'medicine_ready' || r.status === 'completed').length;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
           <div>
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Stethoscope className="text-purple-600" /> Workspace Dokter
              </h2>
              <p className="text-slate-500 text-sm">Kelola pasien, analisa gejala, dan buat resep otomatis dengan AI.</p>
           </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                 <p className="text-slate-500 text-sm font-medium">Total Pasien Hari Ini</p>
                 <h3 className="text-2xl font-bold text-slate-800">{myPatients.length}</h3>
              </div>
              <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Users size={20}/></div>
           </div>
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                 <p className="text-slate-500 text-sm font-medium">Menunggu Pemeriksaan</p>
                 <h3 className="text-2xl font-bold text-slate-800">{pending}</h3>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock size={20}/></div>
           </div>
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                 <p className="text-slate-500 text-sm font-medium">Selesai / Obat Siap</p>
                 <h3 className="text-2xl font-bold text-slate-800">{completed}</h3>
              </div>
              <div className="p-3 bg-green-50 text-green-600 rounded-lg"><ClipboardCheck size={20}/></div>
           </div>
        </div>
        
        {/* Render Laboratory AI Component */}
        <LaboratoryAI />
      </div>
    </Layout>
  );
}
