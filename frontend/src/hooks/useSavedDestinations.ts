"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "ucg-saved-destinations-v1";
const CHANGE_EVENT = "ucg:saved-destinations-updated";
const EMPTY_LIST: string[] = [];

let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_LIST;

function readSavedIds(): string[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_LIST;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_LIST;
    return cachedParsed;
  } catch {
    return EMPTY_LIST;
  }
}

function writeSavedIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(ids);
    cachedRaw = raw;
    cachedParsed = ids;
    window.sessionStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota / restricted context errors gracefully
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getServerSnapshot(): string[] {
  return EMPTY_LIST;
}

/**
 * Shared client-side session bookmark hook used across Homepage and Discover.
 */
export function useSavedDestinations() {
  const savedIds = useSyncExternalStore(
    subscribe,
    readSavedIds,
    getServerSnapshot
  );

  const toggleSave = useCallback((id: string) => {
    const current = readSavedIds();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeSavedIds(next);
  }, []);

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds]
  );

  return {
    savedIds,
    savedCount: savedIds.length,
    toggleSave,
    isSaved,
  };
}
