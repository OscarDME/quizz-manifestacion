"use client";

import { useEffect, useState } from "react";

export default function useCountdownToMidnight() {
  const [remaining, setRemaining] = useState("23:59");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(0, end - now);
      const hh = Math.floor(diff / (1000 * 60 * 60));
      const mm = Math.floor((diff / (1000 * 60)) % 60);
      const ss = Math.floor((diff / 1000) % 60);
      const pad = (v) => String(v).padStart(2, "0");
      setRemaining(`${pad(hh)}:${pad(mm)}:${pad(ss)}`);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, []);

  return remaining;
}
