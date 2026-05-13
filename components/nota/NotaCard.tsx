import Link from "next/link";
import { Nota } from "@/types";
import { formatIDR, formatDate } from "@/lib/formatters";
import { ChevronRight } from "lucide-react";

interface NotaCardProps {
  nota: Nota;
}

export function NotaCard({ nota }: NotaCardProps) {
  return (
    <Link href={`/nota/${nota.id}`}
      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-[#FFC107] hover:shadow-sm transition-all">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-bold text-[#1E3A5F] text-sm">{nota.nomorNota}</span>
          <span className="text-xs text-gray-400">→ {nota.nomorInvoiceRef}</span>
        </div>
        <p className="font-medium text-gray-800 truncate">{nota.klienNama}</p>
        <p className="text-xs text-gray-400 mt-0.5">{formatDate(nota.tanggal)} · {nota.metodePembayaran}</p>
      </div>
      <div className="text-right ml-4 flex-shrink-0 flex items-center gap-3">
        <p className="font-bold text-green-700">{formatIDR(nota.jumlahDibayar)}</p>
        <ChevronRight size={18} className="text-gray-300" />
      </div>
    </Link>
  );
}
