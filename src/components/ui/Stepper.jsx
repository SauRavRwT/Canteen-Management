import { AnimatePresence, motion } from "motion/react";
import { FaMinus, FaPlus } from "react-icons/fa";
import "./Stepper.css";

/** "Add" button that turns into − 1 + once the dish is in the cart. */
const Stepper = ({
  name,
  quantity,
  stock,
  onAdd,
  onSubtract,
  large = false,
}) => {
  const soldOut = stock <= 0 && quantity === 0;

  return (
    <div
      className={`stepper ${large ? "stepper-large" : ""} ${quantity > 0 ? "is-active" : ""}`}
    >
      {quantity === 0 ? (
        <button
          type="button"
          className="stepper-add"
          onClick={onAdd}
          disabled={soldOut}
          aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
        >
          {soldOut ? "Sold out" : "Add"}
          {!soldOut && <FaPlus aria-hidden="true" />}
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={onSubtract}
            aria-label={`Remove one ${name}`}
          >
            <FaMinus aria-hidden="true" />
          </button>
          <span className="stepper-count" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={quantity}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.16 }}
              >
                {quantity}
              </motion.span>
            </AnimatePresence>
          </span>
          <button
            type="button"
            onClick={onAdd}
            disabled={quantity >= stock}
            aria-label={
              quantity >= stock
                ? `No more ${name} in stock`
                : `Add one more ${name}`
            }
          >
            <FaPlus aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
};

export default Stepper;
