import { useEffect, useState } from "react";
import { hours, type Hours } from "../data/site";

export type OpenState = {
  /** Index into `hours` for the current local day (0 = Sunday) */
  todayIndex: number;
  today: Hours;
  isOpen: boolean;
  /** Human-readable status, e.g. "Open now" / "Closed - opens Tuesday 7:00 AM" */
  status: string;
};

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function nextOpenDay(fromDay: number): Hours | undefined {
  for (let step = 1; step <= 7; step += 1) {
    const candidate = hours[(fromDay + step) % 7];
    if (candidate.open) return candidate;
  }
  return undefined;
}

function compute(now: Date): OpenState {
  const todayIndex = now.getDay();
  const today = hours[todayIndex];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const isOpen =
    today.open !== null &&
    today.close !== null &&
    nowMinutes >= minutesOf(today.open) &&
    nowMinutes < minutesOf(today.close);

  let status: string;
  if (isOpen) {
    status = "Open now";
  } else if (today.open && nowMinutes < minutesOf(today.open)) {
    status = `Closed - opens today at ${today.display.split(" to ")[0]}`;
  } else {
    const next = nextOpenDay(todayIndex);
    status = next
      ? `Closed - opens ${next.label} at ${next.display.split(" to ")[0]}`
      : "Closed";
  }

  return { todayIndex, today, isOpen, status };
}

/**
 * Tracks whether the shop is currently open, re-evaluating every minute.
 * This is the modern replacement for the old `current-day.js`, which only
 * highlighted the current row in the hours list.
 */
export default function useOpenNow(): OpenState {
  const [state, setState] = useState<OpenState>(() => compute(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setState(compute(new Date())), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}
