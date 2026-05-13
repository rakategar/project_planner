import { Suspense } from "react";
import { NotaForm } from "@/components/nota/NotaForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewNotaPage() {
  return (
    <div>
      <Link href="/nota" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] mb-6 transition-colors">
        <ArrowLeft size={16} /> Kembali ke Daftar Nota
      </Link>
      <h1 className="text-2xl font-bold text-[#1E3A5F] mb-6">Buat Nota Pembayaran</h1>
      <Suspense>
        <NotaForm />
      </Suspense>
    </div>
  );
}
