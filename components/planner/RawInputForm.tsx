"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePlanner } from "@/hooks/usePlanner";
import { Button } from "@/components/ui/Button";
import { today } from "@/lib/formatters";
import { Sparkles } from "lucide-react";

const EXAMPLE = `Project AR 16 aset 3d + website (kerajaan)

- 16 aset model 3D
- integrasi AR
- Website custom
- free hosting
- free domain

Pengerjaan :
1 - 2 minggu

revisi :
max 2 kali (struktur tiap aset)

Harga :
2.5jt (include 150k x 16 aset + 100k website)

Pembayaran
50% DP pengerjaan 8 aset
Lunas pengerjaan final 16 aset`;

export function RawInputForm() {
  const router = useRouter();
  const { create } = usePlanner();
  const [judul, setJudul] = useState("");
  const [klienNama, setKlienNama] = useState("");
  const [rawInput, setRawInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawInput.trim()) { setError("Deskripsi proyek tidak boleh kosong."); return; }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate-scope", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawInput, judul, klienNama }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Terjadi kesalahan."); return; }

      const scope = create({
        judul: judul || "Proyek Baru",
        klienNama: klienNama || "Klien",
        rawInput,
        scopeDocument: data.scopeDocument,
        tanggalDibuat: today(),
        status: "DRAFT",
      });
      router.push(`/planner/${scope.id}`);
    } catch {
      setError("Gagal menghubungi server. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleGenerate} className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#1E3A5F]">Info Proyek</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama / Judul Proyek</label>
            <input value={judul} onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Project AR 3D Kerajaan"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Klien</label>
            <input value={klienNama} onChange={(e) => setKlienNama(e.target.value)}
              placeholder="Contoh: PT. Nusantara Digital"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-[#1E3A5F]">Deskripsi Proyek</h2>
          <button type="button" onClick={() => setRawInput(EXAMPLE)}
            className="text-xs text-[#1E3A5F] hover:text-[#FFC107] underline transition-colors">
            Pakai contoh
          </button>
        </div>
        <textarea
          rows={12}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="Tempel atau ketik deskripsi proyek di sini secara bebas. AI akan mengubahnya menjadi dokumen Scope of Work yang formal..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] resize-y font-mono"
        />
        <p className="text-xs text-gray-400 mt-2">{rawInput.length}/5000 karakter</p>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3">{error}</p>}

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg" disabled={loading}>
          <Sparkles size={18} />
          {loading ? "AI sedang membuat dokumen..." : "Generate Scope of Work"}
        </Button>
      </div>

      {loading && (
        <div className="text-center py-4 text-sm text-gray-500 animate-pulse">
          Gemini AI sedang memproses deskripsi proyek Anda... Mohon tunggu sebentar.
        </div>
      )}
    </form>
  );
}
