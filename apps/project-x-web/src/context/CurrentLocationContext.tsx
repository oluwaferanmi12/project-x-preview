"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Coords = { latitude: number; longitude: number };

/**
 * - "unknown": not checked yet (first render, or the browser can't tell us)
 * - "prompt": the browser will ask if we request the location
 * - "granted" / "denied": the user has already decided
 * - "unsupported": no Geolocation API (or not on HTTPS/localhost)
 */
export type LocationPermission =
  "unknown" | "prompt" | "granted" | "denied" | "unsupported";

type CurrentLocationContextValue = {
  coords: Coords | null;
  permission: LocationPermission;
  loading: boolean;
  error: string | null;
  /** Shows the browser's permission popup if needed, then reads the position. */
  requestLocation: () => void;
};

const CurrentLocationContext =
  createContext<CurrentLocationContextValue | null>(null);

const POSITION_OPTIONS: PositionOptions = {
  // City-level accuracy is enough and is much faster than GPS.
  enableHighAccuracy: false,
  timeout: 10_000,
  // Reuse a position the browser got in the last 5 minutes.
  maximumAge: 5 * 60 * 1000,
};

/**
 * Resolves to a live PermissionStatus when the browser can report it, or to a
 * fixed permission when it can't.
 */
const readPermissionStatus = async (): Promise<
  PermissionStatus | LocationPermission
> => {
  if (!("geolocation" in navigator) || !window.isSecureContext) {
    return "unsupported";
  }
  // Older Safari has geolocation but no Permissions API; treat it as "ask".
  if (!navigator.permissions?.query) return "prompt";
  try {
    return await navigator.permissions.query({ name: "geolocation" });
  } catch {
    return "prompt";
  }
};

export function CurrentLocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [permission, setPermission] = useState<LocationPermission>("unknown");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setPermission("unsupported");
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setPermission("granted");
        setLoading(false);
      },
      (positionError) => {
        if (positionError.code === positionError.PERMISSION_DENIED) {
          setPermission("denied");
        }
        setError(positionError.message);
        setLoading(false);
      },
      POSITION_OPTIONS,
    );
  }, []);

  // Read the current permission without triggering the popup.
  // State is only set from the promise callbacks, never directly in the effect
  // body, so this doesn't cause an extra render on mount.
  useEffect(() => {
    let cancelled = false;
    let status: PermissionStatus | null = null;

    const sync = () => {
      if (!status) return;
      setPermission(status.state);
      // Already allowed on an earlier visit, so read it quietly.
      if (status.state === "granted") requestLocation();
    };

    readPermissionStatus().then((result) => {
      if (cancelled) return;
      if (typeof result === "string") {
        setPermission(result);
        return;
      }
      status = result;
      sync();
      // Fires if the user changes it from the browser's site settings.
      status.addEventListener("change", sync);
    });

    return () => {
      cancelled = true;
      status?.removeEventListener("change", sync);
    };
  }, [requestLocation]);

  return (
    <CurrentLocationContext.Provider
      value={{ coords, permission, loading, error, requestLocation }}
    >
      {children}
    </CurrentLocationContext.Provider>
  );
}

export function useCurrentLocation(): CurrentLocationContextValue {
  const ctx = useContext(CurrentLocationContext);
  if (!ctx)
    throw new Error(
      "useCurrentLocation must be used within CurrentLocationProvider",
    );
  return ctx;
}
