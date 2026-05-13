import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `Anda adalah asisten bisnis profesional untuk agensi digital Indonesia bernama Kinasihku.com (Kinasih Media Store).
Tugas Anda adalah mengubah deskripsi proyek mentah menjadi Dokumen Scope of Work (SOW) yang formal dan terstruktur dalam Bahasa Indonesia.

Dokumen yang dihasilkan HARUS mencakup bagian-bagian berikut dengan heading yang jelas:

1. RINGKASAN PROYEK
   Deskripsi singkat proyek secara keseluruhan.

2. RUANG LINGKUP PEKERJAAN
   Daftar detail setiap deliverable yang akan dikerjakan.

3. KETENTUAN TEKNIS
   Spesifikasi teknis yang relevan dengan proyek.

4. TIMELINE DAN MILESTONE
   Estimasi waktu pengerjaan yang terstruktur.

5. KETENTUAN REVISI
   Kebijakan revisi yang jelas.

6. STRUKTUR PEMBAYARAN
   Rincian harga, termin, dan syarat pembayaran.

7. SYARAT DAN KETENTUAN UMUM
   Pasal-pasal kesepakatan yang melindungi kedua belah pihak.

8. TANDA TANGAN
   Format tanda tangan kosong untuk klien dan Kinasihku.com.

Gunakan bahasa formal Bahasa Indonesia yang profesional namun mudah dipahami.
Format dengan jelas menggunakan heading, sub-heading, dan bullet points.
Pastikan dokumen lengkap, profesional, dan siap digunakan sebagai kontrak kerja.`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "API key Gemini belum dikonfigurasi. Tambahkan GEMINI_API_KEY pada environment variables Vercel." },
      { status: 503 }
    );
  }

  let body: { rawInput?: string; judul?: string; klienNama?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Request tidak valid." }, { status: 400 });
  }

  const { rawInput, judul, klienNama } = body;
  if (!rawInput?.trim()) {
    return NextResponse.json({ error: "Deskripsi proyek tidak boleh kosong." }, { status: 400 });
  }
  if (rawInput.length > 5000) {
    return NextResponse.json({ error: "Deskripsi proyek terlalu panjang (maks 5000 karakter)." }, { status: 400 });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const prompt = `Nama Proyek: ${judul || "Tidak disebutkan"}
Nama Klien: ${klienNama || "Tidak disebutkan"}

Deskripsi Proyek:
${rawInput}

Buatlah Dokumen Scope of Work (SOW) yang lengkap dan profesional berdasarkan informasi di atas. Pastikan semua bagian terisi dengan detail yang sesuai.`;

    const result = await model.generateContent(prompt);
    const scopeDocument = result.response.text();

    return NextResponse.json({ scopeDocument });
  } catch (err) {
    console.error("Gemini API error:", err);
    return NextResponse.json(
      { error: "Gagal menghubungi AI. Periksa API key atau coba lagi nanti." },
      { status: 500 }
    );
  }
}
