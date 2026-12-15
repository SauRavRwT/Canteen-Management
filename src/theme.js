/**
 * theme.js: every colour theme in the app lives here.
 *
 * To change a theme, edit its colours. To add one, copy a block, give it a new
 * key and a name: it shows up in the theme picker on its own.
 * To change what new visitors see, edit DEFAULT_THEME / DEFAULT_MODE.
 *
 * Each theme has a light and a dark palette with the same eight colours:
 *   primary    buttons, links, active states (also used as text on bg/surface)
 *   onPrimary  text and icons on top of primary
 *   brand      large colour blocks: the menu banner, the sign-in panel
 *   onBrand    text on top of brand
 *   accent     small highlights on top of brand
 *   bg         page background
 *   surface    cards, sheets, inputs
 *   text       main text
 *
 * Softer tints, borders, secondary text and shadows are mixed from these in
 * index.css, so there is nothing else to update.
 */

export const DEFAULT_THEME = "tomato";
export const DEFAULT_MODE = "system"; // "light" | "dark" | "system"

export const themes = {
  tomato: {
    name: "Tomato",
    light: {
      primary: "#C41C29",
      onPrimary: "#FFFFFF",
      brand: "#C41C29",
      onBrand: "#FFFFFF",
      accent: "#FFC53D",
      bg: "#F8F5F5",
      surface: "#FFFFFF",
      text: "#221516",
    },
    dark: {
      primary: "#FF7379",
      onPrimary: "#2A0709",
      brand: "#7A1620",
      onBrand: "#FFF1F1",
      accent: "#FFC53D",
      bg: "#151011",
      surface: "#211919",
      text: "#F7ECEC",
    },
  },

  mango: {
    name: "Mango",
    light: {
      primary: "#9A5200",
      onPrimary: "#FFFFFF",
      brand: "#FFB627",
      onBrand: "#2C1900",
      accent: "#C42A1C",
      bg: "#F9F7F1",
      surface: "#FFFFFF",
      text: "#261B0C",
    },
    dark: {
      primary: "#FFBE3D",
      onPrimary: "#2C1900",
      brand: "#6A4000",
      onBrand: "#FFF4DF",
      accent: "#FFD27A",
      bg: "#14110B",
      surface: "#201B13",
      text: "#F7F0E3",
    },
  },

  curryLeaf: {
    name: "Curry Leaf",
    light: {
      primary: "#1B7339",
      onPrimary: "#FFFFFF",
      brand: "#155B2E",
      onBrand: "#F0FBF2",
      accent: "#FFC53D",
      bg: "#F3F7F3",
      surface: "#FFFFFF",
      text: "#132017",
    },
    dark: {
      primary: "#6FD08C",
      onPrimary: "#06240F",
      brand: "#17482A",
      onBrand: "#ECF9EF",
      accent: "#FFC53D",
      bg: "#0E1410",
      surface: "#18201A",
      text: "#E9F3EB",
    },
  },

  jamun: {
    name: "Jamun",
    light: {
      primary: "#8A2A6B",
      onPrimary: "#FFFFFF",
      brand: "#6B1D52",
      onBrand: "#FFF0F9",
      accent: "#F7B538",
      bg: "#F8F5F7",
      surface: "#FFFFFF",
      text: "#22131D",
    },
    dark: {
      primary: "#E58BC5",
      onPrimary: "#32061F",
      brand: "#571843",
      onBrand: "#FFEFF8",
      accent: "#F7B538",
      bg: "#141014",
      surface: "#20191F",
      text: "#F5ECF2",
    },
  },

  filterCoffee: {
    name: "Filter Coffee",
    light: {
      primary: "#7A4A2B",
      onPrimary: "#FFFFFF",
      brand: "#4A2C1A",
      onBrand: "#FBEFE4",
      accent: "#E8A04C",
      bg: "#F5F3F1",
      surface: "#FFFFFF",
      text: "#231811",
    },
    dark: {
      primary: "#D9A679",
      onPrimary: "#2B1608",
      brand: "#4A2D1B",
      onBrand: "#FBEFE4",
      accent: "#E8A04C",
      bg: "#131110",
      surface: "#1F1B18",
      text: "#F3ECE6",
    },
  },

  bluePlate: {
    name: "Blue Plate",
    light: {
      primary: "#0B63CE",
      onPrimary: "#FFFFFF",
      brand: "#0B57B7",
      onBrand: "#FFFFFF",
      accent: "#FFC53D",
      bg: "#F3F6FA",
      surface: "#FFFFFF",
      text: "#101A27",
    },
    dark: {
      primary: "#6FB0FF",
      onPrimary: "#04203F",
      brand: "#143F73",
      onBrand: "#EEF6FF",
      accent: "#FFC53D",
      bg: "#0E1217",
      surface: "#171D25",
      text: "#E9F0F8",
    },
  },
};

const THEME_KEY = "canteen:theme";
const MODE_KEY = "theme"; // same key earlier versions used, so choices carry over
const BG_KEY = "canteen:theme-bg"; // read by index.html to avoid a flash on load

const MODES = ["light", "dark", "system"];

const CSS_VARIABLES = {
  primary: "--primary",
  onPrimary: "--on-primary",
  brand: "--brand",
  onBrand: "--on-brand",
  accent: "--accent",
  bg: "--bg",
  surface: "--surface",
  text: "--text",
};

const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage blocked (private mode): fall back to defaults
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice still applies for this visit.
  }
};

export const readThemeChoice = () => {
  const themeId = read(THEME_KEY);
  const mode = read(MODE_KEY);
  return {
    themeId: Object.hasOwn(themes, themeId ?? "") ? themeId : DEFAULT_THEME,
    mode: MODES.includes(mode) ? mode : DEFAULT_MODE,
  };
};

export const saveThemeChoice = ({ themeId, mode }) => {
  write(THEME_KEY, themeId);
  write(MODE_KEY, mode);
};

/** Puts a palette on <html> as CSS variables. `scheme` is "light" or "dark". */
export const applyTheme = (themeId, scheme) => {
  const palette = (themes[themeId] ?? themes[DEFAULT_THEME])[scheme];
  const root = document.documentElement;

  Object.entries(CSS_VARIABLES).forEach(([token, variable]) => {
    root.style.setProperty(variable, palette[token]);
  });
  root.dataset.theme = scheme;
  root.style.backgroundColor = palette.bg;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", palette.bg);
  write(BG_KEY, palette.bg);
};
