import { AnimatePresence, motion } from "motion/react";
import { FaChevronRight } from "react-icons/fa";
import { useStore } from "../../StoreContext";
import { formatPrice, pluralize } from "../../utils/format";
import "./Cart.css";

/** Sticky "view cart" bar above the tab bar, phones only. */
const CartBar = () => {
  const { cart, setCartOpen } = useStore();

  return (
    <AnimatePresence>
      {cart.count > 0 && (
        <motion.button
          type="button"
          className="cart-bar"
          onClick={() => setCartOpen(true)}
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        >
          <span>
            {pluralize(cart.count, "item")}
            <strong>{formatPrice(cart.subtotal)}</strong>
          </span>
          <span className="cart-bar-cta">
            View cart <FaChevronRight aria-hidden="true" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default CartBar;
