import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "../../StoreContext";
import { formatPrice, pluralize } from "../../utils/format";
import DishImage from "../ui/DishImage";
import Sheet from "../ui/Sheet";
import Stepper from "../ui/Stepper";
import Thali from "../ui/Thali";
import "./Cart.css";

const OrderPlaced = ({ order, onViewOrders, onClose }) => (
  <div className="order-placed" role="status">
    <motion.div
      initial={{ scale: 0.6, rotate: -60, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 15 }}
    >
      <Thali />
    </motion.div>
    <h3>Order placed</h3>
    <p>
      {pluralize(order.count, "item")} for {formatPrice(order.total)}.{" "}
      {order.receiptSaved
        ? "Your receipt has been downloaded."
        : "The receipt couldn't be downloaded, but your order is saved."}
    </p>
    <button
      type="button"
      className="btn btn-primary btn-block"
      onClick={onViewOrders}
    >
      View my orders
    </button>
    <button type="button" className="btn btn-quiet btn-block" onClick={onClose}>
      Back to the menu
    </button>
  </div>
);

const CartSheet = () => {
  const navigate = useNavigate();
  const { cart, cartOpen, setCartOpen } = useStore();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  const close = () => {
    setCartOpen(false);
    setPlacedOrder(null);
    setError("");
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    setError("");
    try {
      setPlacedOrder(await cart.placeOrder());
    } catch (err) {
      console.error("Error placing order:", err);
      if (err.message === "offline") {
        setError("You’re offline. Reconnect and try again.");
      } else if (err.code === "PERMISSION_DENIED") {
        // Usually a price or the stock changed at the moment of ordering.
        setError(
          "Your order wasn’t placed because the menu just changed. Check your cart and try again.",
        );
      } else {
        setError("Your order wasn’t placed. Please try again.");
      }
    } finally {
      setPlacing(false);
    }
  };

  const showLines = !placedOrder && cart.lines.length > 0;

  return (
    <Sheet
      open={cartOpen}
      onClose={close}
      placement="side"
      title={placedOrder ? "Thank you" : "Your cart"}
      footer={
        showLines && (
          <>
            {cart.hasStockProblem && (
              <p className="notice notice-warning cart-notice">
                Some dishes are running low. Lower their quantity to continue.
              </p>
            )}
            {error && (
              <p className="notice notice-danger cart-notice" role="alert">
                {error}
              </p>
            )}
            <button
              type="button"
              className="btn btn-primary btn-block cart-submit"
              onClick={handlePlaceOrder}
              disabled={placing || cart.hasStockProblem}
            >
              {placing ? "Placing order…" : "Place order"}
              <span>{formatPrice(cart.total)}</span>
            </button>
          </>
        )
      }
    >
      {placedOrder && (
        <OrderPlaced
          order={placedOrder}
          onClose={close}
          onViewOrders={() => {
            close();
            navigate("/orders");
          }}
        />
      )}

      {!placedOrder && cart.lines.length === 0 && (
        <div className="empty">
          <Thali empty />
          <h2>Your plate is empty</h2>
          <p>Add a dish from the menu and it will show up here.</p>
          <button type="button" className="btn btn-primary" onClick={close}>
            Browse the menu
          </button>
        </div>
      )}

      {showLines && (
        <>
          <ul className="cart-lines">
            <AnimatePresence initial={false}>
              {cart.lines.map((line) => (
                <motion.li
                  key={line.id}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="cart-line">
                    <div className="cart-line-image">
                      <DishImage src={line.image} />
                    </div>
                    <div className="cart-line-info">
                      <h3>{line.name}</h3>
                      <p>{formatPrice(line.price * line.quantity)}</p>
                      {line.quantity > line.stock && (
                        <p className="cart-line-warning">
                          {line.stock > 0
                            ? `Only ${line.stock} left`
                            : "Sold out"}
                        </p>
                      )}
                    </div>
                    <Stepper
                      name={line.name}
                      quantity={line.quantity}
                      stock={line.stock}
                      onAdd={() => cart.add(line)}
                      onSubtract={() => cart.subtract(line)}
                    />
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <button type="button" className="link-btn" onClick={cart.clear}>
            Clear cart
          </button>

          <dl className="bill">
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(cart.subtotal)}</dd>
            </div>
            <div>
              <dt>Tax (5%)</dt>
              <dd>{formatPrice(cart.tax)}</dd>
            </div>
            <div className="bill-total">
              <dt>To pay</dt>
              <dd>{formatPrice(cart.total)}</dd>
            </div>
          </dl>
        </>
      )}
    </Sheet>
  );
};

export default CartSheet;
