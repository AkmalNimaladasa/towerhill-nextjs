"use client";

import { useEffect } from "react";
import { track, type EventName } from "@/lib/analytics";

export function TrackView({ event, params }: { event: EventName; params?: Parameters<typeof track>[1] }) {
  useEffect(() => {
    track(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
