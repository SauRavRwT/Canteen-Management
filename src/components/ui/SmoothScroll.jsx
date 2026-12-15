import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import { cancelFrame, frame, useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

/** Every page starts at the top; Lenis would otherwise keep the old position. */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return null;
};

/** Lenis smooth scrolling, driven by Motion's frame loop so both stay in sync. */
const SmoothScroll = () => {
  const lenisRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const update = ({ timestamp }) => lenisRef.current?.lenis?.raf(timestamp);
    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  return (
    <>
      {!reducedMotion && (
        <ReactLenis
          root
          ref={lenisRef}
          options={{ autoRaf: false, lerp: 0.12 }}
        />
      )}
      <ScrollToTop />
    </>
  );
};

export default SmoothScroll;
