"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useInvoices } from "@/hooks/useInvoices";
import { useNotas } from "@/hooks/useNotas";
import { formatIDR, today } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { Nota } from "@/types";

export function NotaForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { invoices, updatePayment } = useInvoices();
  const { create } = useNotas();

  const preselectedId = searchParams.get("invoiceId") ?? "";
  const [invoiceId, setInvoiceId] = useState(preselectedId);
  const [tanggal, setTanggal] = useState(today());
  const [jumlahDibayar, setJumlahDibayar] = useState(0);
  const [metode, setMetode] = useState<Nota["metodePembayaran"]>("Transfer Bank");
  const [rekening, setRekening] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const availableInvoices = invoices.filter((inv) => inv.status !== "LUNAS");
  const selectedInvoice = invoices.find((inv) => inv.id === invoiceId);

  useEffect(() => {
    if (selectedInvoice) {
      setJumlahDibayar(selectedInvoice.sisaBayar);
    }
  }, [invoiceId, selectedInvoice]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceId) { setError("Pilih invoice terlebih dahulu."); return; }
    if (!selectedInvoice) { setError("Invoice tidak ditemukan."); return; }
    if (jumlahDibayar <= 0) { setError("Jumlah bayar harus lebih dari 0."); return; }
    if (jumlahDibayar > selectedInvoice.sisaBayar) {
      setError(`Jumlah melebihi sisa tagihan (${formatIDR(selectedInvoice.sisaBayar)}).`);
      return;
    }
    setLoading(true);
    setError("");
    const nota = create({
      invoiceId,
      nomorInvoiceRef: selectedInvoice.nomorInvoice,
      tanggal,
      klienNama: selectedInvoice.klien.nama,
      jumlahDibayar,
      metodePembayaran: metode,
      rekeningTujuan: rekening,
      keterangan,
    });
    updatePayment(invoiceId, jumlahDibayar);
    router.push(`/nota/${nota.id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
      {/* Invoice selector */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Pilih Invoice</h2>
        {availableInvoices.length === 0 ? (
          <p className="text-sm text-gray-500">Tidak ada invoice yang belum lunas.</p>
        ) : (
          <select
            value={invoiceId}
            onChange={(e) => setInvoiceId(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
          >
            <option value="">-- Pilih Invoice --</option>
            {availableInvoices.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.nomorInvoice} — {inv.klien.nama} — Sisa: {formatIDR(inv.sisaBayar)}
              </option>
            ))}
          </select>
        )}

        {selectedInvoice && (
          <div className="mt-3 p-3 bg-[#EEF3F8] rounded-lg text-sm text-[#1E3A5F]">
            <span className="font-medium">Sisa Tagihan: </span>
            <span className="font-bold">{formatIDR(selectedInvoice.sisaBayar)}</span>
            <span className="ml-3 text-gray-500">Total: {formatIDR(selectedInvoice.totalAkhir)}</span>
          </div>
        )}
      </div>

      {/* Detail */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-2">Detail Pembayaran</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Pembayaran</label>
          <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Dibayar (Rp)</label>
          <input type="number" min="1" value={jumlahDibayar}
            onChange={(e) => setJumlahDibayar(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Metode Pembayaran</label>
          <select value={metode} onChange={(e) => setMetode(e.target.value as Nota["metodePembayaran"])}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]">
            <option>Transfer Bank</option>
            <option>Cash</option>
            <option>QRIS</option>
            <option>Lainnya</option>
          </select>
        </div>
        {metode === "Transfer Bank" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Info Rekening</label>
            <input type="text" value={rekening} onChange={(e) => setRekening(e.target.value)}
              placeholder="Contoh: BCA 1234567890 a/n Kinasih"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan (opsional)</label>
          <textarea rows={2} value={keterangan} onChange={(e) => setKeterangan(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
        </div>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3">{error}</p>}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={() => router.back()}>Batal</Button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Menyimpan..." : "Buat Nota"}
        </Button>
      </div>
    </form>
  );
}
