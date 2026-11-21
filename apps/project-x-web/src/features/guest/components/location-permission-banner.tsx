"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloseIcon, Location } from "@repo/icons";
import { Button, Container, Text } from "@repo/ui";
import { useCurrentLocation } from "@/context/CurrentLocationContext";

const DISMISSED_KEY = "location-banner-dismissed-at";
// After "Not now", wait this long before asking again.
const DISMISS_FOR_MS = 7 * 24 * 60 * 60 * 1000;
// Let the page settle first so the banner isn't the first thing they see.
const SHOW_DELAY_MS = 1500;

const wasRecentlyDismissed = () => {
  try {
    const dismissedAt = Number(localStorage.getItem(DISMISSED_KEY));
    return !!dismissedAt && Date.now() - dismissedAt < DISMISS_FOR_MS;
  } catch {
    return false;
  }
};

/**
 * Explains why we want the visitor's location before the browser's own popup
 * appears. Only shows while the browser would still ask ("prompt"), so a
 * visitor who already allowed or blocked it never sees it.
 */
export const LocationPermissionBanner = () => {
  const { permission, requestLocation } = useCurrentLocation();
  // True once the delay has passed and "Not now" wasn't clicked recently.
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (permission !== "prompt") return;
    const timer = setTimeout(
      () => setReady(!wasRecentlyDismissed()),
      SHOW_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [permission]);

  // Derived rather than stored, so it hides as soon as the permission changes.
  const visible = permission === "prompt" && ready && !closed;

  const handleAllow = () => {
    setClosed(true);
    requestLocation();
  };

  const handleNotNow = () => {
    setClosed(true);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // Storage blocked (e.g. private mode): the banner just shows next visit.
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-labelledby="location-banner-title"
          className="fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-96"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Container className="relative flex gap-4 rounded-3xl bg-surface p-5 shadow-[0_14px_40px_rgba(17,17,17,0.12)]">
            <Container className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-p50">
              <Location size={20} className="text-primary" />
            </Container>

            <Container className="flex flex-col gap-1 pr-6">
              <Text id="location-banner-title" variant="h5" tone="primary">
                See properties near you
              </Text>
              <Text variant="body-sm" tone="secondary">
                Allow your location so we can show homes close to where you are.
                We only use it while you browse.
              </Text>

              <Container className="mt-3 flex gap-3">
                <Button shorter variant="secondary" onClick={handleAllow}>
                  Allow location
                </Button>
                <Button shorter variant="transparent" onClick={handleNotNow}>
                  Not now
                </Button>
              </Container>
            </Container>

            <Button
              variant="transparent"
              shorter
              aria-label="Close"
              onClick={handleNotNow}
              className="absolute top-3 right-3 text-secondary"
            >
              <CloseIcon size={18} />
            </Button>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
