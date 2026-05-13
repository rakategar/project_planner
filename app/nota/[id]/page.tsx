"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useNotas } from "@/hooks/useNotas";
import { useInvoices } from "@/hooks/useInvoices";
import { NotaDetail } from "@/components/nota/NotaDetail";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Nota, Invoice } from "@/types";
import { ArrowLeft, Printer, Trash2 } from "lucide-react";

export default function NotaViewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { notas, remove } = useNotas();
  const { invoices } = useInvoices();
  const [nota, setNota] = useState<Nota | null>(null);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    const found = notas.find((n) => n.id === id);
    if (found) {
      setNota(found);
      const inv = invoices.find((i) => i.id === found.invoiceId);
      if (inv) setInvoice(inv);
    }
  }, [notas, invoices, id]);

  if (!nota) return <div className="text-center py-20 text-gray-400">Memuat...</div>;

  const handleDelete = () => {
    remove(id);
    router.push("/nota");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 no-print">
        <Link href="/nota" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors">
          <ArrowLeft size={16} /> Kembali
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => window.open(`/nota/${id}/print`, "_blank")}>
            <Printer size={16} /> Cetak / PDF
          </Button>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}><Trash2 size={16} /></Button>
        </div>
      </div>

      <NotaDetail nota={nota} totalInvoice={invoice?.totalAkhir} />

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Hapus Nota"
        onConfirm={handleDelete}
        confirmLabel="Ya, Hapus"
        confirmVariant="danger"
      >
        Yakin ingin menghapus nota <strong>{nota.nomorNota}</strong>?
      </Modal>
    </div>
  );
}
