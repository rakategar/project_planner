"use client";
import Link from "next/link";
import { useInvoices } from "@/hooks/useInvoices";
import { InvoiceCard } from "@/components/invoice/InvoiceCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FileText, PlusCircle } from "lucide-react";

export default function InvoicePage() {
  const { invoices } = useInvoices();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A5F]">Invoice</h1>
          <p className="text-sm text-gray-500 mt-0.5">{invoices.length} invoice tersimpan</p>
        </div>
        <Link href="/invoice/new">
          <Button variant="primary">
            <PlusCircle size={16} /> Buat Invoice
          </Button>
        </Link>
      </div>

      {invoices.length === 0 ? (
        <EmptyState
          icon={<FileText size={56} />}
          title="Belum ada invoice"
          description="Buat invoice pertama Anda untuk mulai menagih klien."
          action={
            <Link href="/invoice/new">
              <Button variant="primary"><PlusCircle size={16} /> Buat Invoice Pertama</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {invoices.map((inv) => (
            <InvoiceCard key={inv.id} invoice={inv} />
          ))}
        </div>
      )}
    </div>
  );
}
