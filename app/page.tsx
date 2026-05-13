import Link from "next/link";
import Image from "next/image";
import { FileText, Receipt, Briefcase, ArrowRight } from "lucide-react";

const modules = [
  {
    href: "/invoice",
    icon: FileText,
    label: "Invoice",
    description: "Buat dan kelola invoice proyek. Cetak atau download PDF.",
    color: "bg-blue-50 border-blue-200 hover:border-blue-400",
    iconColor: "text-blue-600 bg-blue-100",
  },
  {
    href: "/nota",
    icon: Receipt,
    label: "Nota Pembayaran",
    description: "Bukti pelunasan atau DP yang terhubung langsung ke invoice.",
    color: "bg-green-50 border-green-200 hover:border-green-400",
    iconColor: "text-green-700 bg-green-100",
  },
  {
    href: "/planner",
    icon: Briefcase,
    label: "Project Planner",
    description: "Ketik deskripsi proyek, AI buat dokumen Scope of Work profesional.",
    color: "bg-yellow-50 border-yellow-200 hover:border-yellow-400",
    iconColor: "text-yellow-700 bg-yellow-100",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <Image src="/logo.png" alt="Kinasihku.com" width={200} height={60} className="mx-auto h-16 w-auto mb-6" />
        <h1 className="text-3xl font-bold text-[#1E3A5F]">Business Tools</h1>
        <p className="mt-2 text-gray-500">Kelola invoice, nota, dan scope proyek dalam satu tempat.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {modules.map(({ href, icon: Icon, label, description, color, iconColor }) => (
          <Link
            key={href}
            href={href}
            className={`group relative flex flex-col p-6 rounded-2xl border-2 transition-all ${color} hover:shadow-lg`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconColor}`}>
              <Icon size={24} />
            </div>
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-2">{label}</h2>
            <p className="text-sm text-gray-600 flex-1">{description}</p>
            <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#1E3A5F]">
              Buka <ArrowRight size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
