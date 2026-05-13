"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useInvoices } from "@/hooks/useInvoices";
import { InvoiceDetail } from "@/components/invoice/InvoiceDetail";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Invoice } from "@/types";
import { ArrowLeft, Printer, Trash2, Receipt } from "lucide-react";

export default function InvoiceViewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { invoices, remove } = useInvoices();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    const found = invoices.find((inv) => inv.id === id);
    if (found) setInvoice(found);
  }, [invoices, id]);

  if (!invoice) {
    return <div className="text-center py-20 text-gray-400">Memuat...</div>;
  }

  const handleDelete = () => {
    remove(id);
    router.push("/invoice");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 no-print">
        <Link href="/invoice" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1E3A5F] transition-colors">
          <ArrowLeft size={16} /> Kembali
        </Link>
        <div className="flex items-center gap-2">
          {invoice.status !== "LUNAS" && (
            <Link href={`/nota/new?invoiceId=${invoice.id}`}>
              <Button variant="secondary"><Receipt size={16} /> Buat Nota</Button>
            </Link>
          )}
          <Button variant="outline" onClick={() => window.open(`/invoice/${id}/print`, "_blank")}>
            <Printer size={16} /> Cetak / PDF
          </Button>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      <InvoiceDetail invoice={invoice} />

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Hapus Invoice"
        onConfirm={handleDelete}
        confirmLabel="Ya, Hapus"
        confirmVariant="danger"
      >
        Yakin ingin menghapus invoice <strong>{invoice.nomorInvoice}</strong>? Tindakan ini tidak bisa dibatalkan.
      </Modal>
    </div>
  );
}
