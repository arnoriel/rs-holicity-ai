import { useHospital } from '../../context/HospitalContext';
import { Calendar, Pill, Clock, Activity, AlertCircle, FileText } from 'lucide-react';
import ConsultationAI from './ConsultationAI';

export default function UserDashboard() {
  const { currentUser, reservations } = useHospital();
  const myReservations = reservations.filter(r => r.userId === currentUser?.id);
  
  // Menghitung Stats Sederhana
  const activeCount = myReservations.filter(r => r.status !== 'completed').length;
  const readyCount = myReservations.filter(r => r.status === 'medicine_ready').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section dengan Gradient */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 shadow-xl shadow-blue-200">
        <div className="relative z-10 text-white">
          <h1 className="text-3xl font-bold mb-2">Selamat Datang, {currentUser?.name}! 👋</h1>
          <p className="text-blue-100 opacity-90 max-w-xl">
            Jangan lupa cek jadwal konsultasi dan pengambilan obat Anda hari ini. Kesehatan Anda adalah prioritas kami.
          </p>
        </div>
        {/* Dekorasi Background */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Quick Stats Grid - Mengisi kekosongan layar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Calendar size={24}/></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Konsultasi</p>
            <p className="text-2xl font-bold text-slate-800">{myReservations.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg"><Activity size={24}/></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Berjalan (Aktif)</p>
            <p className="text-2xl font-bold text-slate-800">{activeCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg"><Pill size={24}/></div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Obat Siap</p>
            <p className="text-2xl font-bold text-slate-800">{readyCount}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Kolom Kiri: History List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-indigo-600" /> Riwayat & Jadwal
            </h2>
          </div>
          
          <div className="space-y-4">
            {myReservations.length === 0 && (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
                <div className="mx-auto w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 mb-3">
                  <Calendar size={24} />
                </div>
                <p className="text-slate-500 font-medium">Belum ada riwayat konsultasi.</p>
                <p className="text-sm text-slate-400">Gunakan AI Assistant di samping untuk mendaftar.</p>
              </div>
            )}
            
            {myReservations.map(res => (
              <div key={res.id} className="group bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4">
                      <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg">
                        {res.doctorName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">{res.doctorName}</h3>
                        <p className="text-slate-500 text-sm flex items-center gap-1">
                          {res.specialty}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize border
                      ${res.status === 'medicine_ready' ? 'bg-green-50 text-green-700 border-green-200' : 
                        res.status === 'completed' ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                      {res.status === 'medicine_ready' ? 'Obat Siap Diambil' : res.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-indigo-400" /> 
                      <span className="font-medium">{res.date} — {res.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle size={16} className="text-red-400" />
                      <span className="truncate">Keluhan: {res.symptoms}</span>
                    </div>
                  </div>

                  {/* Tampilan Resep */}
                  {res.status === 'medicine_ready' && res.prescription && (
                    <div className="mt-4 pt-4 border-t border-dashed border-slate-200">
                      <div className="bg-green-50/50 p-4 rounded-lg border border-green-100">
                        <h4 className="font-bold text-green-800 flex items-center gap-2 mb-3 text-sm uppercase tracking-wide">
                          <Pill size={16} /> Resep & Analisa Dokter
                        </h4>
                        <div className="space-y-2 text-sm text-slate-700">
                          <p><span className="font-semibold text-green-700">Diagnosa:</span> {res.prescription.analysis}</p>
                          <div>
                             <span className="font-semibold text-green-700">Obat:</span>
                             <div className="flex flex-wrap gap-2 mt-1">
                                {res.prescription.medicines.map((m, i) => (
                                  <span key={i} className="bg-white px-2 py-1 rounded border border-green-200 text-xs font-medium text-green-800 shadow-sm">
                                    {m}
                                  </span>
                                ))}
                             </div>
                          </div>
                        </div>
                        <div className="mt-3 text-xs flex items-center gap-2 text-green-800 bg-green-100/50 px-3 py-2 rounded-md font-bold w-fit">
                           <Clock size={14}/> Estimasi Pengambilan: {res.prescription.pickupTime}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Chatbot */}
        <div className="lg:col-span-1 lg:sticky lg:top-24">
          <ConsultationAI />
        </div>
      </div>
    </div>
  );
}
