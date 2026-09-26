import { useSyncExternalStore } from 'react';

// One clock for the whole app: it ticks at the start of each minute while something shows it.
let now = new Date();
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function tick() {
  now = new Date();
  listeners.forEach((listener) => listener());
  timer = setTimeout(tick, 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) tick();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) clearTimeout(timer);
  };
}

/** The current time, updated every minute: enough for a clock that shows hours and minutes. */
export function useNow(): Date {
  return useSyncExternalStore(subscribe, () => now);
}
