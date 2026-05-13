"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAll } from "@/lib/storage";
import { ProjectScope, STORAGE_KEYS } from "@/types";
import { ScopePreview } from "@/components/planner/ScopePreview";

export default function PlannerPrintPage() {
  const { id } = useParams<{ id: string }>();
  const [scope, setScope] = useState<ProjectScope | null>(null);

  useEffect(() => {
    const all = getAll<ProjectScope>(STORAGE_KEYS.SCOPES);
    const found = all.find((s) => s.id === id);
    if (found) {
      setScope(found);
      setTimeout(() => window.print(), 500);
    }
  }, [id]);

  if (!scope) return <div className="p-8 text-gray-400">Memuat...</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <ScopePreview scope={scope} />
    </div>
  );
}
