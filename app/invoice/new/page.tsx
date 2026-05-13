import { InvoiceForm } from "@/components/invoice/InvoiceForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewInvoicePage() {
  return (
    <div>
      <Link href="/invoice" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] mb-6 transition-colors">
        <ArrowLeft size={16} /> Kembali ke Daftar Invoice
      </Link>
      <h1 className="text-2xl font-bold text-[#1E3A5F] mb-6">Buat Invoice Baru</h1>
      <InvoiceForm />
    </div>
  );
}
