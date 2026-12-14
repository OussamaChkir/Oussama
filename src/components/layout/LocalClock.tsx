"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** Live time in Sfax, like "GMT+5 // LOCAL 22:23:48" in the reference. */
export function LocalClock({ label }: { label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => "--:--:--",
  );
  return (
    <p className="label whitespace-nowrap text-mute">
      {site.timeZoneLabel} {"//"} {label}{" "}
      <time className="tabular-nums text-paper" suppressHydrationWarning>
        {time}
      </time>
    </p>
  );
}
