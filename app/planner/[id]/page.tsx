"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { usePlanner } from "@/hooks/usePlanner";
import { ScopePreview } from "@/components/planner/ScopePreview";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProjectScope } from "@/types";
import { ArrowLeft, Printer, Trash2, CheckCircle } from "lucide-react";

export default function PlannerViewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { scopes, update, remove } = usePlanner();
  const [scope, setScope] = useState<ProjectScope | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    const found = scopes.find((s) => s.id === id);
    if (found) setScope(found);
  }, [scopes, id]);

  if (!scope) return <div className="text-center py-20 text-gray-400">Memuat...</div>;

  const handleDelete = () => {
    remove(id);
    router.push("/planner");
  };

  const handleFinalize = () => {
    update(id, { status: "FINAL" });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 no-print">
        <Link href="/planner" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors">
          <ArrowLeft size={16} /> Kembali
        </Link>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {scope.status === "DRAFT" && (
            <Button variant="secondary" onClick={handleFinalize}>
              <CheckCircle size={16} /> Jadikan Final
            </Button>
          )}
          <Button variant="outline" onClick={() => window.open(`/planner/${id}/print`, "_blank")}>
            <Printer size={16} /> Cetak / PDF
          </Button>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}><Trash2 size={16} /></Button>
        </div>
      </div>

      <ScopePreview scope={scope} />

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Hapus Dokumen SOW"
        onConfirm={handleDelete}
        confirmLabel="Ya, Hapus"
        confirmVariant="danger"
      >
        Yakin ingin menghapus dokumen <strong>{scope.judul}</strong>?
      </Modal>
    </div>
  );
}
