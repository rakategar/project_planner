"use client";
import { useState, useEffect, useCallback } from "react";
import { Nota, STORAGE_KEYS } from "@/types";
import { getAll, save, getNextId } from "@/lib/storage";

export function useNotas() {
  const [notas, setNotas] = useState<Nota[]>([]);

  useEffect(() => {
    setNotas(getAll<Nota>(STORAGE_KEYS.NOTAS));
  }, []);

  const refresh = useCallback(() => {
    setNotas(getAll<Nota>(STORAGE_KEYS.NOTAS));
  }, []);

  const getById = useCallback(
    (id: string) => notas.find((n) => n.id === id),
    [notas]
  );

  const create = useCallback((data: Omit<Nota, "id" | "nomorNota" | "createdAt">) => {
    const id = getNextId(STORAGE_KEYS.COUNTER_NOTA, "NOT");
    const now = new Date().toISOString();
    const newNota: Nota = { ...data, id, nomorNota: id, createdAt: now };
    const all = getAll<Nota>(STORAGE_KEYS.NOTAS);
    save(STORAGE_KEYS.NOTAS, [newNota, ...all]);
    setNotas([newNota, ...all]);
    return newNota;
  }, []);

  const remove = useCallback((id: string) => {
    const all = getAll<Nota>(STORAGE_KEYS.NOTAS).filter((n) => n.id !== id);
    save(STORAGE_KEYS.NOTAS, all);
    setNotas(all);
  }, []);

  const getByInvoiceId = useCallback(
    (invoiceId: string) => notas.filter((n) => n.invoiceId === invoiceId),
    [notas]
  );

  return { notas, refresh, getById, create, remove, getByInvoiceId };
}
