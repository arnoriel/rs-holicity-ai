const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const MODEL = import.meta.env.VITE_AI_MODEL;

export const analyzePrescription = async (symptoms: string, doctorNotes: string) => {
  const systemPrompt = `
    Anda adalah AI Apoteker Klinis. 
    Tugas: Menganalisis gejala dan catatan dokter.
    
    OUTPUT HARUS HANYA JSON TANPA TEXT LAIN:
    {
      "analysis": "string",
      "medicines": ["string"],
      "advice": "string",
      "pickupEstimation": "string" 
    }
  `;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173", // Beberapa provider butuh ini
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Gejala: ${symptoms}. Catatan Dokter: ${doctorNotes}` }
        ],
        response_format: { type: "json_object" } // Memaksa AI kirim JSON (jika model support)
      })
    });

    const data = await response.json();
    let content = data.choices[0].message.content;

    // --- TRACING & CLEANING ---
    // Hapus karakter Markdown ```json atau ``` jika ada
    content = content.replace(/```json|```/g, "").trim();
    
    return JSON.parse(content);
  } catch (error) {
    console.error("Medicine AI Error:", error);
    return {
      analysis: "Gagal memproses data medis. " + (error instanceof Error ? error.message : ""),
      medicines: [],
      advice: "Silakan hubungi apoteker langsung.",
      pickupEstimation: "Unknown"
    };
  }
};