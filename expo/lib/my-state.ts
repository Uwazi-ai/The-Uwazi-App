import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const KEY = "uwazi.my-state";
let current: string | null = null;
let read = false;
const listeners = new Set<(code: string | null) => void>();

function publish(code: string | null) {
  current = code;
  listeners.forEach((listener) => listener(code));
}

export function setMyState(code: string | null): void {
  publish(code);
  if (code) void AsyncStorage.setItem(KEY, code);
  else void AsyncStorage.removeItem(KEY);
}

/** The chosen state as last read; null before the first read or when none is chosen. */
export function getMyState(): string | null {
  return current;
}

/** The state this person chose, kept on this phone only. */
export function useMyState(): string | null {
  const [code, setCode] = useState(current);
  useEffect(() => {
    listeners.add(setCode);
    if (!read) {
      read = true;
      AsyncStorage.getItem(KEY)
        .then((saved) => {
          if (saved && current === null) publish(saved);
        })
        .catch(() => {});
    } else {
      setCode(current);
    }
    return () => {
      listeners.delete(setCode);
    };
  }, []);
  return code;
}
