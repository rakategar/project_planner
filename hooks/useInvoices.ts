"use client";
import { useState, useEffect, useCallback } from "react";
import { Invoice, STORAGE_KEYS } from "@/types";
import { getAll, save, getNextId } from "@/lib/storage";

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    setInvoices(getAll<Invoice>(STORAGE_KEYS.INVOICES));
  }, []);

  const refresh = useCallback(() => {
    setInvoices(getAll<Invoice>(STORAGE_KEYS.INVOICES));
  }, []);

  const getById = useCallback(
    (id: string) => invoices.find((inv) => inv.id === id),
    [invoices]
  );

  const create = useCallback((data: Omit<Invoice, "id" | "nomorInvoice" | "createdAt" | "updatedAt">) => {
    const id = getNextId(STORAGE_KEYS.COUNTER_INVOICE, "INV");
    const now = new Date().toISOString();
    const newInvoice: Invoice = { ...data, id, nomorInvoice: id, createdAt: now, updatedAt: now };
    const all = getAll<Invoice>(STORAGE_KEYS.INVOICES);
    save(STORAGE_KEYS.INVOICES, [newInvoice, ...all]);
    setInvoices([newInvoice, ...all]);
    return newInvoice;
  }, []);

  const update = useCallback((id: string, data: Partial<Invoice>) => {
    const all = getAll<Invoice>(STORAGE_KEYS.INVOICES);
    const updated = all.map((inv) =>
      inv.id === id ? { ...inv, ...data, updatedAt: new Date().toISOString() } : inv
    );
    save(STORAGE_KEYS.INVOICES, updated);
    setInvoices(updated);
  }, []);

  const updatePayment = useCallback((id: string, jumlahBayar: number) => {
    const all = getAll<Invoice>(STORAGE_KEYS.INVOICES);
    const updated = all.map((inv) => {
      if (inv.id !== id) return inv;
      const newDp = inv.dp + jumlahBayar;
      const newSisa = Math.max(0, inv.totalAkhir - newDp);
      const newStatus = newSisa <= 0 ? "LUNAS" : "DP";
      return { ...inv, dp: newDp, sisaBayar: newSisa, status: newStatus as Invoice["status"], updatedAt: new Date().toISOString() };
    });
    save(STORAGE_KEYS.INVOICES, updated);
    setInvoices(updated);
  }, []);

  const remove = useCallback((id: string) => {
    const all = getAll<Invoice>(STORAGE_KEYS.INVOICES).filter((inv) => inv.id !== id);
    save(STORAGE_KEYS.INVOICES, all);
    setInvoices(all);
  }, []);

  return { invoices, refresh, getById, create, update, updatePayment, remove };
}
