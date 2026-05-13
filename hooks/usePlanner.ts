"use client";
import { useState, useEffect, useCallback } from "react";
import { ProjectScope, STORAGE_KEYS } from "@/types";
import { getAll, save, getNextId } from "@/lib/storage";

export function usePlanner() {
  const [scopes, setScopes] = useState<ProjectScope[]>([]);

  useEffect(() => {
    setScopes(getAll<ProjectScope>(STORAGE_KEYS.SCOPES));
  }, []);

  const refresh = useCallback(() => {
    setScopes(getAll<ProjectScope>(STORAGE_KEYS.SCOPES));
  }, []);

  const getById = useCallback(
    (id: string) => scopes.find((s) => s.id === id),
    [scopes]
  );

  const create = useCallback(
    (data: Omit<ProjectScope, "id" | "createdAt" | "updatedAt">) => {
      const id = getNextId(STORAGE_KEYS.COUNTER_SCOPE, "SKP");
      const now = new Date().toISOString();
      const newScope: ProjectScope = { ...data, id, createdAt: now, updatedAt: now };
      const all = getAll<ProjectScope>(STORAGE_KEYS.SCOPES);
      save(STORAGE_KEYS.SCOPES, [newScope, ...all]);
      setScopes([newScope, ...all]);
      return newScope;
    },
    []
  );

  const update = useCallback((id: string, data: Partial<ProjectScope>) => {
    const all = getAll<ProjectScope>(STORAGE_KEYS.SCOPES);
    const updated = all.map((s) =>
      s.id === id ? { ...s, ...data, updatedAt: new Date().toISOString() } : s
    );
    save(STORAGE_KEYS.SCOPES, updated);
    setScopes(updated);
  }, []);

  const remove = useCallback((id: string) => {
    const all = getAll<ProjectScope>(STORAGE_KEYS.SCOPES).filter((s) => s.id !== id);
    save(STORAGE_KEYS.SCOPES, all);
    setScopes(all);
  }, []);

  return { scopes, refresh, getById, create, update, remove };
}
