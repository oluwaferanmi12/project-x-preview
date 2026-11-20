"use client";

import { useCallback, useEffect, useState } from "react";

/** Ticks down once per second from `seconds` to 0; `restart` starts it again. */
export const useCountdown = (seconds: number) => {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) return;
    const timer = setTimeout(() => setRemaining((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);

  const restart = useCallback(() => setRemaining(seconds), [seconds]);

  return { remaining, isRunning: remaining > 0, restart };
};
