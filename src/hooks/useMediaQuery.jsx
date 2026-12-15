import { useCallback, useSyncExternalStore } from "react";

export const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (callback) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", callback);
      return () => list.removeEventListener("change", callback);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
};

/** Same breakpoint as the CSS: phones get bottom sheets and the tab bar. */
export const useIsMobile = () => useMediaQuery("(max-width: 720px)");
