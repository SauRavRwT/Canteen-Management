import { motion } from "motion/react";
import { FaAdjust, FaCheck, FaMoon, FaPalette, FaSun } from "react-icons/fa";
import { useTheme } from "../../ThemeContext";
import { themes } from "../../theme";
import Popover from "../ui/Popover";
import "./ThemePicker.css";

const MODES = [
  { id: "light", label: "Light", icon: FaSun },
  { id: "dark", label: "Dark", icon: FaMoon },
  { id: "system", label: "Auto", icon: FaAdjust },
];

const ThemePicker = ({ className }) => {
  const { themeId, mode, scheme, setThemeId, setMode } = useTheme();

  return (
    <Popover label="Change theme" trigger={<FaPalette />} className={className}>
      <div className="segmented" role="group" aria-label="Brightness">
        {MODES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
          >
            {mode === id && (
              <motion.span
                className="segmented-thumb"
                layoutId="theme-mode"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Icon aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <div className="theme-options" role="group" aria-label="Colour theme">
        {Object.entries(themes).map(([id, theme]) => {
          const palette = theme[scheme];
          return (
            <button
              key={id}
              type="button"
              className="theme-option"
              aria-pressed={themeId === id}
              onClick={() => setThemeId(id)}
            >
              <span
                className="theme-swatch"
                style={{
                  background: `linear-gradient(135deg, ${palette.brand} 50%, ${palette.accent} 50%)`,
                  color: palette.onBrand,
                }}
              >
                {themeId === id && <FaCheck aria-hidden="true" />}
              </span>
              {theme.name}
            </button>
          );
        })}
      </div>
    </Popover>
  );
};

export default ThemePicker;
