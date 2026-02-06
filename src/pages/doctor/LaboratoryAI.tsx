import { useState } from 'react';
import { useHospital } from '../../context/HospitalContext';
import { analyzePrescription } from '../../services/AIMedicine';
import { Microscope, Pill, CheckCircle, User, ArrowRight, Activity } from 'lucide-react';

export default function LaboratoryAI() {
  const { currentUser, reservations, updateReservation } = useHospital();
  const myPatients = reservations.filter(r => r.doctorId === currentUser?.id && r.status === 'pending');
  
  const [selectedRes, setSelectedRes] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [aiResult, setAiResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const selectedPatientData = reservations.find(r => r.id === selectedRes);

  const handleAnalyze = async () => {
    if(!selectedRes) return;
    setLoading(true);
    const result = await analyzePrescription(selectedPatientData?.symptoms || '', notes);
    setAiResult(result);
    setLoading(false);
  };

  const handleForwardToUser = () => {
    if(!selectedRes || !aiResult) return;
    updateReservation(selectedRes, {
      status: 'medicine_ready',
      prescription: {
        analysis: aiResult.analysis,
        medicines: aiResult.medicines,
        pickupTime: aiResult.pickupEstimation
      }
    });
    alert("Resep berhasil dikirim ke Dashboard Pasien!");
    setAiResult(null);
    setSelectedRes(null);
    setNotes('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
      
      {/* Sidebar List Pasien (4 Kolom) */}
      <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-bold text-slate-700 flex items-center gap-2">
            <User size={18} className="text-purple-600" /> Antrian Pasien ({myPatients.length})
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {myPatients.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm">
              <CheckCircle size={32} className="mb-2 opacity-20"/>
              Tidak ada pasien antri.
            </div>
          )}
          {myPatients.map(res => (
            <div 
              key={res.id} 
              onClick={() => { setSelectedRes(res.id); setAiResult(null); setNotes(''); }}
              className={`p-4 rounded-xl cursor-pointer transition-all border
                ${selectedRes === res.id 
                  ? 'border-purple-500 bg-purple-50 shadow-sm ring-1 ring-purple-500' 
                  : 'border-transparent hover:bg-slate-50 border-slate-100'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-slate-800 text-sm">Pasien #{res.userId.slice(-4)}</span>
                <span className="text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border">{res.time}</span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">{res.symptoms}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Analysis Panel (8 Kolom) */}
      <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        {selectedRes && selectedPatientData ? (
          <div className="flex flex-col h-full">
            {/* Header Detail */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <div>
                  <h3 className="font-bold text-lg text-slate-800">Analisa Medis & Resep</h3>
                  <p className="text-sm text-slate-500 flex items-center gap-2">
                    <Activity size={14} className="text-red-500"/> 
                    Keluhan Utama: <span className="font-medium text-slate-700">{selectedPatientData.symptoms}</span>
                  </p>
               </div>
               <div className="text-right text-xs text-slate-400">
                  ID: {selectedPatientData.id}
               </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
                <label className="block text-sm font-medium text-slate-700 mb-2">Catatan Dokter (Observasi Tambahan)</label>
                <textarea 
                  className="w-full border border-slate-200 bg-slate-50 p-4 rounded-xl mb-6 h-32 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
                  placeholder="Contoh: Tekanan darah 140/90, suhu tubuh 38C..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                />

                {!aiResult ? (
                   <button 
                    onClick={handleAnalyze} 
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl hover:shadow-lg transition-all flex justify-center items-center gap-2 font-medium"
                   >
                    {loading ? (
                        <>
                           <span className="animate-spin">⌛</span> AI Sedang Menganalisa...
                        </>
                    ) : (
                        <><Microscope size={18}/> Generate Resep dengan AI</>
                    )}
                  </button>
                ) : (
                  <div className="bg-green-50 rounded-xl border border-green-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                     <div className="bg-green-100/50 p-3 border-b border-green-200 flex items-center gap-2 text-green-800 font-bold">
                        <Pill size={18}/> Hasil Analisa AI
                     </div>
                     <div className="p-5 space-y-4">
                        <div>
                           <h4 className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">Diagnosa</h4>
                           <p className="text-sm text-slate-700">{aiResult.analysis}</p>
                        </div>
                        <div>
                           <h4 className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">Resep Obat</h4>
                           <div className="flex flex-wrap gap-2">
                              {aiResult.medicines.map((m:string, i:number) => (
                                 <span key={i} className="bg-white px-3 py-1 rounded-full text-xs font-medium text-slate-700 border border-green-200 shadow-sm">
                                    {m}
                                 </span>
                              ))}
                           </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 mt-2 border-t border-green-200/50">
                           <span className="text-xs text-green-700 font-semibold bg-green-200/50 px-2 py-1 rounded">
                              Estimasi: {aiResult.pickupEstimation}
                           </span>
                           <button 
                             onClick={handleForwardToUser}
                             className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
                           >
                             <CheckCircle size={16} /> Kirim ke Pasien <ArrowRight size={16}/>
                           </button>
                        </div>
                     </div>
                  </div>
                )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50/30">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
               <Microscope size={32} className="text-slate-300" />
            </div>
            <p className="font-medium">Pilih pasien dari antrian untuk memulai analisa.</p>
          </div>
        )}
      </div>
    </div>
  );
}
