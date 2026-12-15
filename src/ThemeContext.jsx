import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { applyTheme, readThemeChoice, saveThemeChoice } from "./theme";

const ThemeContext = createContext();

/** { themeId, mode, setThemeId, setMode }: mode is "light" | "dark" | "system". */
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}

const osDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const subscribeToOs = (callback) => {
  osDarkQuery.addEventListener("change", callback);
  return () => osDarkQuery.removeEventListener("change", callback);
};

export function ThemeProvider({ children }) {
  const [choice, setChoice] = useState(readThemeChoice);
  const osDark = useSyncExternalStore(subscribeToOs, () => osDarkQuery.matches);
  const { themeId, mode } = choice;
  const scheme = mode === "system" ? (osDark ? "dark" : "light") : mode;

  // Before paint, so the first frame already has the right colours.
  useLayoutEffect(() => applyTheme(themeId, scheme), [themeId, scheme]);

  const update = useCallback((change) => {
    setChoice((previous) => {
      const next = { ...previous, ...change };
      saveThemeChoice(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      themeId,
      mode,
      scheme,
      setThemeId: (id) => update({ themeId: id }),
      setMode: (nextMode) => update({ mode: nextMode }),
    }),
    [themeId, mode, scheme, update],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
