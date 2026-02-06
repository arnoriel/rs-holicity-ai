// /Users/azriel/Project/rumah-sakit/src/pages/user/ConsultationAI.tsx

import { useState, useRef, useEffect } from 'react';
import { useHospital } from '../../context/HospitalContext';
import { chatWithAI } from '../../services/AIChatbot';
import { Send, Bot, User, Sparkles } from 'lucide-react';

export default function ConsultationAI() {
  const { doctors, currentUser, addReservation } = useHospital();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user'|'ai', content: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll ke bawah
  useEffect(() => {
    if(scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if(!input.trim()) return;
    const userMsg = input;
    
    // Simpan snapshot history sebelum pesan baru ditambahkan
    const chatHistory = [...messages];

    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    // Kirim chatHistory ke AI agar AI ingat percakapan sebelumnya
    const response = await chatWithAI(userMsg, doctors, chatHistory);

    if (response.type === 'booking') {
      const now = new Date();
      // Format YYYY-MM-DD menggunakan waktu lokal
      const localDate = now.getFullYear() + '-' + 
                        String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                        String(now.getDate()).padStart(2, '0');

      const newReservation = {
        id: `res-${Date.now()}`,
        userId: currentUser!.id,
        doctorId: response.doctorId,
        doctorName: response.doctorName,
        specialty: response.specialty,
        date: localDate,
        time: response.time,
        symptoms: response.reason || userMsg,
        status: 'pending'
      };
      
      // @ts-ignore
      addReservation(newReservation);
      
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `✅ <b>Berhasil!</b><br/>Saya telah menjadwalkan konsultasi dengan <b>${response.doctorName}</b> (${response.specialty}) pada jam ${response.time}.<br/><br/>Keluhan: ${response.reason}` 
      }]);
    } else {
      setMessages(prev => [...prev, { role: 'ai', content: response.message }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100 ring-4 ring-slate-50/50">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center gap-3 shadow-md z-10">
        <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="font-bold text-white text-base">Dr. AI Assistant</h2>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <p className="text-blue-100 text-xs">Online & Ready to Help</p>
          </div>
        </div>
      </div>
      
      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scroll-smooth">
        {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 p-6 opacity-70">
                <Sparkles className="w-12 h-12 mb-2 text-indigo-300"/>
                <p className="text-sm font-medium">Ceritakan keluhan kesehatan Anda.</p>
                <p className="text-xs mt-1">"Kepala saya pusing sejak kemarin"</p>
            </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
             {m.role === 'ai' && <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-2 border border-indigo-200 flex-shrink-0"><Bot size={16} className="text-indigo-600"/></div>}
             
            <div className={`max-w-[85%] p-3.5 text-sm leading-relaxed shadow-sm
              ${m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-2xl rounded-tl-sm'}`}>
              <div dangerouslySetInnerHTML={{ __html: m.content }} />
            </div>

            {m.role === 'user' && <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center ml-2 border border-blue-200 flex-shrink-0"><User size={16} className="text-blue-600"/></div>}
          </div>
        ))}
        {loading && (
           <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm border border-slate-200 shadow-sm flex items-center gap-2">
                 <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-0"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-300"></div>
                 </div>
                 <span className="text-xs text-slate-400 font-medium">Menganalisa...</span>
              </div>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex gap-2 relative">
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ketik keluhan Anda..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-inner"
            onKeyPress={e => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend} 
            disabled={!input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
