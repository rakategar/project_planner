import Image from "next/image";
import { Nota } from "@/types";
import { formatIDR, formatDate } from "@/lib/formatters";

interface NotaDetailProps {
  nota: Nota;
  totalInvoice?: number;
}

export function NotaDetail({ nota, totalInvoice }: NotaDetailProps) {
  const isLunas = totalInvoice !== undefined && nota.jumlahDibayar >= totalInvoice;
  return (
    <div id="nota-print" className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm max-w-lg mx-auto">
      {/* Header */}
      <div className="bg-[#1E3A5F] px-8 py-6 flex items-center justify-between">
        <Image src="/logo.png" alt="Kinasihku.com" width={120} height={36} className="h-9 w-auto" />
        <div className="text-right">
          <div className="text-[#FFC107] font-bold text-lg tracking-wide">
            {isLunas ? "BUKTI PELUNASAN" : "BUKTI PEMBAYARAN DP"}
          </div>
          <div className="text-white/70 text-xs mt-1">{nota.nomorNota}</div>
        </div>
      </div>

      <div className="px-8 py-6 space-y-4">
        <div className="grid grid-cols-2 gap-y-3 text-sm">
          <span className="text-gray-500 font-medium">Nama Klien</span>
          <span className="font-semibold text-[#1E3A5F] text-right">{nota.klienNama}</span>

          <span className="text-gray-500 font-medium">Ref. Invoice</span>
          <span className="text-right">{nota.nomorInvoiceRef}</span>

          <span className="text-gray-500 font-medium">Tanggal</span>
          <span className="text-right">{formatDate(nota.tanggal)}</span>

          <span className="text-gray-500 font-medium">Metode</span>
          <span className="text-right">{nota.metodePembayaran}</span>

          {nota.rekeningTujuan && (
            <>
              <span className="text-gray-500 font-medium">Rekening</span>
              <span className="text-right text-xs">{nota.rekeningTujuan}</span>
            </>
          )}
        </div>

        {/* Amount box */}
        <div className="bg-[#EEF3F8] rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Jumlah Dibayar</p>
          <p className="text-2xl font-bold text-[#1E3A5F]">{formatIDR(nota.jumlahDibayar)}</p>
        </div>

        {nota.keterangan && (
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Keterangan</p>
            <p className="text-sm text-gray-600">{nota.keterangan}</p>
          </div>
        )}

        {/* QRIS */}
        <div className="border-t pt-4 flex items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Pembayaran Via QRIS</p>
            <p className="font-semibold text-[#1E3A5F] text-sm">Kinasih Media Store</p>
            <p className="text-xs text-gray-500">NMID: ID1023267920511</p>
          </div>
          <Image src="/qris.png" alt="QRIS" width={80} height={80} className="w-20 h-20 object-contain rounded-lg border border-gray-200" />
        </div>

        {/* Signature */}
        <div className="border-t pt-6 grid grid-cols-2 gap-8 text-center text-sm">
          <div>
            <p className="text-gray-500 mb-10">Penerima</p>
            <div className="border-t border-gray-300 pt-2 font-medium text-[#1E3A5F]">Kinasihku.com</div>
          </div>
          <div>
            <p className="text-gray-500 mb-10">Pembayar</p>
            <div className="border-t border-gray-300 pt-2 font-medium text-gray-600">{nota.klienNama}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
