// /Users/azriel/Project/rumah-sakit/src/services/AIChatbot.tsx

import type { Doctor } from '../types';

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const MODEL = import.meta.env.VITE_AI_MODEL;

export const chatWithAI = async (
  message: string, 
  availableDoctors: Doctor[], 
  history: {role: 'user'|'ai', content: string}[]
) => {
  const now = new Date();
  // Menggunakan hour12: false agar format 24 jam konsisten (misal 13:44)
  const currentTimeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
  const currentDateString = now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const doctorList = availableDoctors.map(d => 
    `- ID: ${d.id}, Nama: ${d.name}, Spesialis: ${d.specialty}, Jadwal Jam: ${d.schedule.join(', ')}`
  ).join('\n');

  // Konversi format history agar sesuai dengan kebutuhan API (user & assistant)
  const messageHistory = history.map(h => ({
    role: h.role === 'ai' ? 'assistant' : 'user',
    content: h.content
  }));

  const systemPrompt = `
    Anda adalah Asisten Resepsionis Pintar RS Digital.
    
    WAKTU SEKARANG: ${currentDateString}, Jam ${currentTimeString}.

    Tugas Anda:
    1. Analisis keluhan pasien dengan empati dan ingat konteks percakapan sebelumnya.
    2. Jika user menyebutkan jam setelah mendiskusikan dokter tertentu, lakukan booking untuk dokter TERSEBUT. JANGAN mengganti dokter secara tiba-tiba.
    3. WAJIB: Jika melakukan booking, pilih jam yang ADA di jadwal dokter DAN HARUS LEBIH BESAR (setelah) dari jam sekarang (${currentTimeString}).
    4. JANGAN PERNAH membuat reservasi di jam yang sudah lewat.
    5. Jika semua jadwal dokter untuk hari ini sudah lewat, katakan bahwa jadwal hari ini penuh dan sarankan periksa jadwal besok.

    DAFTAR DOKTER TERSEDIA:
    ${doctorList}
    
    ATURAN OUTPUT (WAJIB JSON):
    - Jika booking valid: {"type": "booking", "doctorId": "...", "doctorName": "...", "specialty": "...", "time": "jam yang belum lewat", "reason": "Penjelasan singkat sesuai keluhan"}
    - Jika hanya chat biasa atau jam sudah lewat: {"type": "chat", "message": "..."}
    - JANGAN memberikan teks apapun diluar format JSON.
  `;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          ...messageHistory,
          { role: "user", content: message }
        ],
        response_format: { type: "json_object" } 
      })
    });
    
    const data = await response.json();
    const content = data.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error("AI Error:", error);
    return { type: "chat", message: "Maaf, layanan pendaftaran otomatis sedang mengalami gangguan." };
  }
};