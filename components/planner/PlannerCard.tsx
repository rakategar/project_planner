import Link from "next/link";
import { ProjectScope } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/formatters";
import { ChevronRight } from "lucide-react";

interface PlannerCardProps {
  scope: ProjectScope;
}

export function PlannerCard({ scope }: PlannerCardProps) {
  return (
    <Link href={`/planner/${scope.id}`}
      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-[#FFC107] hover:shadow-sm transition-all">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-bold text-[#1E3A5F] text-sm">{scope.id}</span>
          <Badge status={scope.status} />
        </div>
        <p className="font-medium text-gray-800 truncate">{scope.judul}</p>
        <p className="text-xs text-gray-400 mt-0.5">{scope.klienNama} · {formatDate(scope.tanggalDibuat)}</p>
      </div>
      <ChevronRight size={18} className="text-gray-300 flex-shrink-0 ml-4" />
    </Link>
  );
}
