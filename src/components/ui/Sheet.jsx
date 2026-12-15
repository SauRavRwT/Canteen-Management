import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useLenis } from "lenis/react";
import { FaTimes } from "react-icons/fa";
import { useIsMobile } from "../../hooks/useMediaQuery";
import "./Sheet.css";

const MOTION = {
  bottom: { hidden: { y: "100%" }, shown: { y: 0 } },
  side: { hidden: { x: "100%" }, shown: { x: 0 } },
  center: {
    hidden: { opacity: 0, y: 24, scale: 0.97 },
    shown: { opacity: 1, y: 0, scale: 1 },
  },
};

const SheetDialog = ({
  onClose,
  title,
  hideTitle,
  placement,
  footer,
  children,
}) => {
  const dialogRef = useRef(null);
  const dragControls = useDragControls();
  const lenis = useLenis();
  const isMobile = useIsMobile();
  const position = isMobile ? "bottom" : placement;

  // <dialog> gives us the focus trap, Escape key and inert page for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    const previousFocus = document.activeElement;
    dialog.showModal();
    // Whatever the body doesn't fill is the space reserved for the scrollbar.
    const gutter =
      window.innerWidth - document.body.getBoundingClientRect().width;
    root.style.setProperty("--scrollbar-width", `${gutter}px`);
    root.classList.add("sheet-open");
    return () => {
      dialog.close();
      root.classList.remove("sheet-open");
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  return (
    <dialog
      ref={dialogRef}
      className={`sheet sheet-${position}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <motion.div
        className="sheet-backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        key={position}
        className="sheet-panel"
        initial={MOTION[position].hidden}
        animate={MOTION[position].shown}
        exit={MOTION[position].hidden}
        transition={{ type: "spring", stiffness: 380, damping: 38 }}
        drag={isMobile ? "y" : false}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.9 }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.y > 120 || velocity.y > 600) onClose();
        }}
      >
        {isMobile && (
          <div
            className="sheet-handle"
            onPointerDown={(event) => dragControls.start(event)}
            aria-hidden="true"
          />
        )}
        <div
          className={`sheet-header ${hideTitle ? "sheet-header-floating" : ""}`}
        >
          {!hideTitle && <h2>{title}</h2>}
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>
        <div className="sheet-body" data-lenis-prevent>
          {children}
        </div>
        {footer && <div className="sheet-footer">{footer}</div>}
      </motion.div>
    </dialog>
  );
};

/**
 * Modal sheet. On phones it always slides up from the bottom and can be dragged
 * down to close; on larger screens `placement` is "center" or "side".
 */
const Sheet = ({ open, placement = "center", ...props }) => (
  <AnimatePresence>
    {open && <SheetDialog placement={placement} {...props} />}
  </AnimatePresence>
);

export default Sheet;
