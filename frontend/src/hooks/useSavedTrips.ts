"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { SavedTripRecord } from "@/types/trip-planner";

const STORAGE_KEY = "ucg-saved-trips-v1";
const CHANGE_EVENT = "ucg:saved-trips-updated";
const EMPTY_TRIPS: SavedTripRecord[] = [];

let cachedRaw: string | null = null;
let cachedParsed: SavedTripRecord[] = EMPTY_TRIPS;

function readSavedTrips(): SavedTripRecord[] {
  if (typeof window === "undefined") return EMPTY_TRIPS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_TRIPS;
      return cachedParsed;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? (parsed as SavedTripRecord[])
      : EMPTY_TRIPS;
    return cachedParsed;
  } catch {
    return EMPTY_TRIPS;
  }
}

function writeSavedTrips(trips: SavedTripRecord[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(trips);
    cachedRaw = raw;
    cachedParsed = trips;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors gracefully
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

function getServerSnapshot(): SavedTripRecord[] {
  return EMPTY_TRIPS;
}

/**
 * Persists user-created trip plans in browser localStorage.
 */
export function useSavedTrips() {
  const savedTrips = useSyncExternalStore(
    subscribe,
    readSavedTrips,
    getServerSnapshot
  );

  const saveTrip = useCallback((trip: SavedTripRecord) => {
    const current = readSavedTrips();
    const next = [trip, ...current.filter((t) => t.id !== trip.id)].slice(
      0,
      15
    );
    writeSavedTrips(next);
  }, []);

  const deleteTrip = useCallback((id: string) => {
    const current = readSavedTrips();
    writeSavedTrips(current.filter((t) => t.id !== id));
  }, []);

  return {
    savedTrips,
    saveTrip,
    deleteTrip,
  };
}
