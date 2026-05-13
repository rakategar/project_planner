import { RawInputForm } from "@/components/planner/RawInputForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewPlannerPage() {
  return (
    <div>
      <Link href="/planner" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] mb-6 transition-colors">
        <ArrowLeft size={16} /> Kembali ke Daftar SOW
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1E3A5F]">Buat Scope of Work Baru</h1>
        <p className="text-sm text-gray-500 mt-1">
          Deskripsikan proyek secara bebas — Gemini AI akan mengubahnya menjadi dokumen formal.
        </p>
      </div>
      <RawInputForm />
    </div>
  );
}
