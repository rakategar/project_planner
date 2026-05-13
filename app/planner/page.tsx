"use client";
import Link from "next/link";
import { usePlanner } from "@/hooks/usePlanner";
import { PlannerCard } from "@/components/planner/PlannerCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Briefcase, PlusCircle } from "lucide-react";

export default function PlannerPage() {
  const { scopes } = usePlanner();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A5F]">Project Planner</h1>
          <p className="text-sm text-gray-500 mt-0.5">{scopes.length} dokumen tersimpan</p>
        </div>
        <Link href="/planner/new">
          <Button variant="primary"><PlusCircle size={16} /> Buat SOW Baru</Button>
        </Link>
      </div>

      {scopes.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={56} />}
          title="Belum ada dokumen SOW"
          description="Deskripsikan proyek Anda dan AI akan membuat Scope of Work profesional secara otomatis."
          action={
            <Link href="/planner/new">
              <Button variant="primary"><PlusCircle size={16} /> Buat SOW Pertama</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {scopes.map((scope) => <PlannerCard key={scope.id} scope={scope} />)}
        </div>
      )}
    </div>
  );
}
