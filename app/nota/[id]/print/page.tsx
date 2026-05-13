"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAll } from "@/lib/storage";
import { Nota, Invoice, STORAGE_KEYS } from "@/types";
import { NotaDetail } from "@/components/nota/NotaDetail";

export default function NotaPrintPage() {
  const { id } = useParams<{ id: string }>();
  const [nota, setNota] = useState<Nota | null>(null);
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    const allNotas = getAll<Nota>(STORAGE_KEYS.NOTAS);
    const allInvoices = getAll<Invoice>(STORAGE_KEYS.INVOICES);
    const found = allNotas.find((n) => n.id === id);
    if (found) {
      setNota(found);
      const inv = allInvoices.find((i) => i.id === found.invoiceId);
      if (inv) setInvoice(inv);
      setTimeout(() => window.print(), 500);
    }
  }, [id]);

  if (!nota) return <div className="p-8 text-gray-400">Memuat...</div>;

  return (
    <div className="p-8">
      <NotaDetail nota={nota} totalInvoice={invoice?.totalAkhir} />
    </div>
  );
}
