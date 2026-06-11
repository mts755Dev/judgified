"use client";

import { useCallback, useEffect, useState } from "react";
import { getStore, saveStore } from "@/lib/store";
import type { AppData } from "@/lib/types";

export function useStore() {
  const [data, setData] = useState<AppData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(getStore());
    setLoaded(true);
  }, []);

  const update = useCallback((updater: (d: AppData) => AppData) => {
    setData((prev) => {
      if (!prev) return prev;
      const next = updater(structuredClone(prev));
      saveStore(next);
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    setData(getStore());
  }, []);

  return { data, loaded, update, refresh };
}
