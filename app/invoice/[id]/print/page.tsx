"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getAll } from "@/lib/storage";
import { Invoice, STORAGE_KEYS } from "@/types";
import { InvoiceDetail } from "@/components/invoice/InvoiceDetail";

export default function InvoicePrintPage() {
  const { id } = useParams<{ id: string }>();
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    const all = getAll<Invoice>(STORAGE_KEYS.INVOICES);
    const found = all.find((inv) => inv.id === id);
    if (found) {
      setInvoice(found);
      setTimeout(() => window.print(), 500);
    }
  }, [id]);

  if (!invoice) return <div className="p-8 text-gray-400">Memuat...</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <InvoiceDetail invoice={invoice} />
    </div>
  );
}
