import Image from "next/image";
import { Invoice } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatIDR, formatDate } from "@/lib/formatters";

interface InvoiceDetailProps {
  invoice: Invoice;
}

export function InvoiceDetail({ invoice }: InvoiceDetailProps) {
  return (
    <div id="invoice-print" className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="bg-[#1E3A5F] px-8 py-6 flex items-center justify-between">
        <Image src="/logo.png" alt="Kinasihku.com" width={140} height={42} className="h-10 w-auto" />
        <div className="text-right">
          <div className="text-[#FFC107] font-bold text-2xl tracking-wider">INVOICE</div>
          <div className="text-white/80 text-sm mt-1">{invoice.nomorInvoice}</div>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Meta row */}
        <div className="flex flex-col sm:flex-row justify-between gap-6 mb-6">
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Tagihan Untuk</p>
            <p className="font-bold text-[#1E3A5F] text-base">{invoice.klien.nama}</p>
            {invoice.klien.alamat && <p className="text-sm text-gray-600">{invoice.klien.alamat}</p>}
            {invoice.klien.email && <p className="text-sm text-gray-600">{invoice.klien.email}</p>}
            {invoice.klien.telepon && <p className="text-sm text-gray-600">{invoice.klien.telepon}</p>}
          </div>
          <div className="text-right space-y-1 text-sm">
            <div className="flex justify-end items-center gap-2">
              <span className="text-gray-500">Status</span>
              <Badge status={invoice.status} />
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-700">Tanggal:</span> {formatDate(invoice.tanggal)}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-700">Jatuh Tempo:</span> {formatDate(invoice.jatuhTempo)}
            </div>
          </div>
        </div>

        {/* Items table */}
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1E3A5F] text-white">
                <th className="px-4 py-3 text-left rounded-tl-lg w-8">#</th>
                <th className="px-4 py-3 text-left">Deskripsi</th>
                <th className="px-4 py-3 text-center w-16">Qty</th>
                <th className="px-4 py-3 text-right w-36">Harga Satuan</th>
                <th className="px-4 py-3 text-right rounded-tr-lg w-36">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
                  <td className="px-4 py-3 text-gray-800">{item.deskripsi}</td>
                  <td className="px-4 py-3 text-center text-gray-700">{item.qty}</td>
                  <td className="px-4 py-3 text-right text-gray-700">{formatIDR(item.hargaSatuan)}</td>
                  <td className="px-4 py-3 text-right font-medium text-[#1E3A5F]">{formatIDR(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="flex justify-end mb-6">
          <div className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">{formatIDR(invoice.subtotal)}</span>
            </div>
            {invoice.diskon > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-500">Diskon</span>
                <span className="text-red-600">- {formatIDR(invoice.diskon)}</span>
              </div>
            )}
            {invoice.ppn > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-500">PPN ({invoice.ppn}%)</span>
                <span>{formatIDR(invoice.totalPpn)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-base text-[#1E3A5F] border-t pt-2">
              <span>Total</span>
              <span>{formatIDR(invoice.totalAkhir)}</span>
            </div>
            {invoice.dp > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Sudah Dibayar (DP)</span>
                <span>- {formatIDR(invoice.dp)}</span>
              </div>
            )}
            {invoice.sisaBayar > 0 && (
              <div className="flex justify-between font-bold text-red-700 border-t pt-2">
                <span>Sisa Tagihan</span>
                <span>{formatIDR(invoice.sisaBayar)}</span>
              </div>
            )}
          </div>
        </div>

        {/* QRIS */}
        <div className="border-t pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Pembayaran Via QRIS</p>
            <p className="font-semibold text-[#1E3A5F] text-sm">Kinasih Media Store</p>
            <p className="text-xs text-gray-500">NMID: ID1023267920511</p>
            <p className="text-xs text-gray-400 mt-2">Scan QRIS menggunakan aplikasi e-wallet atau mobile banking manapun.</p>
          </div>
          <Image src="/qris.png" alt="QRIS Kinasihku" width={120} height={120} className="w-28 h-28 object-contain rounded-lg border border-gray-200" />
        </div>

        {/* Catatan */}
        {invoice.catatan && (
          <div className="border-t mt-4 pt-4">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Catatan</p>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.catatan}</p>
          </div>
        )}

        {/* Footer */}
        <div className="border-t mt-6 pt-4 text-center">
          <p className="text-xs text-gray-400">Terima kasih atas kepercayaan Anda kepada <strong>Kinasihku.com</strong></p>
        </div>
      </div>
    </div>
  );
}
