import Image from "next/image";
import { ProjectScope } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/formatters";

interface ScopePreviewProps {
  scope: ProjectScope;
}

export function ScopePreview({ scope }: ScopePreviewProps) {
  return (
    <div id="scope-print" className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="bg-[#1E3A5F] px-8 py-6 flex items-center justify-between">
        <Image src="/logo.png" alt="Kinasihku.com" width={140} height={42} className="h-10 w-auto" />
        <div className="text-right">
          <div className="text-[#FFC107] font-bold text-lg tracking-wide">SCOPE OF WORK</div>
          <div className="text-white/70 text-xs mt-1">{scope.id}</div>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Meta */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6 pb-6 border-b">
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Nama Proyek</p>
            <p className="font-bold text-[#1E3A5F] text-lg">{scope.judul}</p>
            <p className="text-sm text-gray-600 mt-0.5">Klien: <span className="font-medium">{scope.klienNama}</span></p>
          </div>
          <div className="text-right space-y-1 text-sm">
            <div className="flex justify-end items-center gap-2">
              <span className="text-gray-500">Status</span>
              <Badge status={scope.status} />
            </div>
            <p className="text-gray-500">Dibuat: {formatDate(scope.tanggalDibuat)}</p>
          </div>
        </div>

        {/* Document body */}
        <div className="prose prose-sm max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed">
          {scope.scopeDocument}
        </div>

        {/* Footer */}
        <div className="border-t mt-8 pt-4 text-center">
          <p className="text-xs text-gray-400">
            Dokumen ini dibuat oleh <strong>Kinasihku.com</strong> — {formatDate(scope.tanggalDibuat)}
          </p>
        </div>
      </div>
    </div>
  );
}
