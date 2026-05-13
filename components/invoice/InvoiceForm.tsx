"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Invoice, LineItem } from "@/types";
import { useInvoices } from "@/hooks/useInvoices";
import { formatIDR, today, addDays } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { LineItemRow } from "./LineItemRow";
import { PlusCircle } from "lucide-react";

function newItem(): LineItem {
  return { id: crypto.randomUUID(), deskripsi: "", qty: 1, hargaSatuan: 0, subtotal: 0 };
}

export function InvoiceForm() {
  const router = useRouter();
  const { create } = useInvoices();

  const [klien, setKlien] = useState({ nama: "", alamat: "", email: "", telepon: "" });
  const [tanggal, setTanggal] = useState(today());
  const [jatuhTempo, setJatuhTempo] = useState(addDays(today(), 7));
  const [items, setItems] = useState<LineItem[]>([newItem()]);
  const [diskon, setDiskon] = useState(0);
  const [ppn, setPpn] = useState(0);
  const [catatan, setCatatan] = useState("");
  const [loading, setLoading] = useState(false);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.subtotal, 0), [items]);
  const totalPpn = useMemo(() => Math.round(subtotal * ppn / 100), [subtotal, ppn]);
  const totalAkhir = useMemo(() => subtotal - diskon + totalPpn, [subtotal, diskon, totalPpn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!klien.nama.trim()) { alert("Nama klien wajib diisi."); return; }
    if (items.every((i) => !i.deskripsi)) { alert("Minimal 1 item wajib diisi."); return; }
    setLoading(true);
    const invoice = create({
      tanggal,
      jatuhTempo,
      klien,
      items,
      subtotal,
      diskon,
      ppn,
      totalPpn,
      totalAkhir,
      dp: 0,
      sisaBayar: totalAkhir,
      status: "BELUM LUNAS",
      catatan,
    });
    router.push(`/invoice/${invoice.id}`);
  };

  const updateItem = (idx: number, updated: LineItem) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? updated : it)));
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const addItem = () => setItems((prev) => [...prev, newItem()]);

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Klien */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Data Klien</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Klien *</label>
            <input required value={klien.nama} onChange={(e) => setKlien({ ...klien, nama: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
            <input value={klien.telepon} onChange={(e) => setKlien({ ...klien, telepon: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={klien.email} onChange={(e) => setKlien({ ...klien, email: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
            <input value={klien.alamat} onChange={(e) => setKlien({ ...klien, alamat: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
        </div>
      </div>

      {/* Tanggal */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Tanggal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Invoice</label>
            <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jatuh Tempo</label>
            <input type="date" value={jatuhTempo} onChange={(e) => setJatuhTempo(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Item / Layanan</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-2 text-left text-xs font-semibold text-gray-500 w-8">#</th>
                <th className="pb-2 text-left text-xs font-semibold text-gray-500">Deskripsi</th>
                <th className="pb-2 text-left text-xs font-semibold text-gray-500 w-20">Qty</th>
                <th className="pb-2 text-left text-xs font-semibold text-gray-500 w-36">Harga Satuan</th>
                <th className="pb-2 text-right text-xs font-semibold text-gray-500 w-36">Subtotal</th>
                <th className="pb-2 w-8" />
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <LineItemRow key={item.id} item={item} index={idx}
                  onChange={(u) => updateItem(idx, u)}
                  onRemove={() => removeItem(idx)} />
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" onClick={addItem}
          className="mt-4 flex items-center gap-2 text-sm text-[#1E3A5F] font-medium hover:text-[#FFC107] transition-colors">
          <PlusCircle size={18} /> Tambah Item
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Ringkasan</h2>
        <div className="max-w-sm ml-auto space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">{formatIDR(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-sm gap-4">
            <span className="text-gray-600">Diskon</span>
            <input type="number" min="0" value={diskon} onChange={(e) => setDiskon(Number(e.target.value))}
              className="w-36 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-right focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          <div className="flex justify-between items-center text-sm gap-4">
            <span className="text-gray-600">PPN (%)</span>
            <input type="number" min="0" max="100" value={ppn} onChange={(e) => setPpn(Number(e.target.value))}
              className="w-36 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-right focus:outline-none focus:ring-2 focus:ring-[#FFC107]" />
          </div>
          {ppn > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total PPN ({ppn}%)</span>
              <span>{formatIDR(totalPpn)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold text-[#1E3A5F] border-t pt-3">
            <span>Total Akhir</span>
            <span>{formatIDR(totalAkhir)}</span>
          </div>
        </div>
      </div>

      {/* Catatan */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-[#1E3A5F] mb-4">Catatan (opsional)</h2>
        <textarea rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)}
          placeholder="Catatan tambahan untuk klien..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] resize-none" />
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={() => router.back()}>Batal</Button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan Invoice"}
        </Button>
      </div>
    </form>
  );
}
