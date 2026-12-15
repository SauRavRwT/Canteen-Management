import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { FaSearch, FaTimes } from "react-icons/fa";
import Thali from "../ui/Thali";

const mealNow = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "breakfast";
  if (hour >= 11 && hour < 16) return "lunch";
  if (hour >= 16 && hour < 19) return "a snack";
  return "dinner";
};

const Hero = ({ status, search, onSearch, disabled = false }) => {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const turn = useTransform(scrollY, [0, 700], [0, 110]);

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>What’s for {mealNow()}?</h1>
        <p>{status}</p>
        <div className="hero-search">
          <FaSearch aria-hidden="true" />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            placeholder="Search for a dish"
            aria-label="Search the menu"
            value={search}
            onChange={(event) => onSearch?.(event.target.value)}
            disabled={disabled}
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearch("")}
              aria-label="Clear search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>
      <motion.div
        className="hero-plate"
        style={reducedMotion ? undefined : { rotate: turn }}
      >
        <Thali />
      </motion.div>
    </section>
  );
};

export default Hero;
