import Link from "next/link";
import { Invoice } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatIDR, formatDate } from "@/lib/formatters";
import { ChevronRight } from "lucide-react";

interface InvoiceCardProps {
  invoice: Invoice;
}

export function InvoiceCard({ invoice }: InvoiceCardProps) {
  return (
    <Link href={`/invoice/${invoice.id}`}
      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-[#FFC107] hover:shadow-sm transition-all">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-bold text-[#1E3A5F] text-sm">{invoice.nomorInvoice}</span>
          <Badge status={invoice.status} />
        </div>
        <p className="font-medium text-gray-800 truncate">{invoice.klien.nama}</p>
        <p className="text-xs text-gray-400 mt-0.5">{formatDate(invoice.tanggal)}</p>
      </div>
      <div className="text-right ml-4 flex-shrink-0 flex items-center gap-3">
        <div>
          <p className="font-bold text-[#1E3A5F]">{formatIDR(invoice.totalAkhir)}</p>
          {invoice.sisaBayar > 0 && invoice.dp > 0 && (
            <p className="text-xs text-gray-400">Sisa: {formatIDR(invoice.sisaBayar)}</p>
          )}
        </div>
        <ChevronRight size={18} className="text-gray-300" />
      </div>
    </Link>
  );
}
