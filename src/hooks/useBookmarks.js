import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "eventra:bookmarks";

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return [];
}

const listeners = new Set();

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(load);

  useEffect(() => {
    listeners.add(setBookmarks);
    return () => listeners.delete(setBookmarks);
  }, []);

  const toggleBookmark = useCallback((eventId) => {
    setBookmarks((prev) => {
      const next = prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      listeners.forEach((l) => l(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback((eventId) => bookmarks.includes(eventId), [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
}
