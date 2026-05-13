"use client";
import Link from "next/link";
import { useNotas } from "@/hooks/useNotas";
import { NotaCard } from "@/components/nota/NotaCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Receipt, PlusCircle } from "lucide-react";

export default function NotaPage() {
  const { notas } = useNotas();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A5F]">Nota Pembayaran</h1>
          <p className="text-sm text-gray-500 mt-0.5">{notas.length} nota tersimpan</p>
        </div>
        <Link href="/nota/new">
          <Button variant="primary"><PlusCircle size={16} /> Buat Nota</Button>
        </Link>
      </div>

      {notas.length === 0 ? (
        <EmptyState
          icon={<Receipt size={56} />}
          title="Belum ada nota"
          description="Buat bukti pembayaran setelah klien melakukan pembayaran."
          action={
            <Link href="/nota/new">
              <Button variant="primary"><PlusCircle size={16} /> Buat Nota Pertama</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {notas.map((nota) => <NotaCard key={nota.id} nota={nota} />)}
        </div>
      )}
    </div>
  );
}
