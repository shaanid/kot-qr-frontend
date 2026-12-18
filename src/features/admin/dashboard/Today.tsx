"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const subscribe = () => () => {};

/** Renders today's date in the browser only (keeps the page prerenderable). */
export function Today() {
  const today = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => ""
  );
  return <span suppressHydrationWarning>{today || " "}</span>;
}
