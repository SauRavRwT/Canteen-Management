import { useEffect, useMemo, useState } from "react";
import { increment, ref, serverTimestamp, update } from "firebase/database";
import { database } from "../firebase";
import { roundMoney, TAX_RATE } from "../utils/format";
import { downloadReceipt } from "../utils/receipt";

const CART_KEY = "cart";

// Only ids and quantities are stored; names, prices and stock always come from
// the live menu, so a saved cart can never order at an old price.
const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
    return saved
      .filter((item) => item?.id != null && item.quantity > 0)
      .map((item) => ({ id: String(item.id), quantity: item.quantity }));
  } catch {
    return [];
  }
};

export const useCart = (products, currentUser) => {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable: the cart still works until the page is closed.
    }
  }, [items]);

  const lines = useMemo(() => {
    const menu = new Map(products.map((product) => [product.id, product]));
    return items
      .filter((item) => menu.has(item.id))
      .map((item) => {
        const { quantity: stock, ...product } = menu.get(item.id);
        return { ...product, stock, quantity: item.quantity };
      });
  }, [items, products]);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = roundMoney(
    lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
  );
  const tax = roundMoney(subtotal * TAX_RATE);
  const total = roundMoney(subtotal + tax);
  const hasStockProblem = lines.some((line) => line.quantity > line.stock);

  const quantityOf = (id) =>
    items.find((item) => item.id === id)?.quantity ?? 0;

  const add = (product) => {
    const stock =
      products.find((item) => item.id === product.id)?.quantity ?? 0;
    setItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);
      if ((existing?.quantity ?? 0) >= stock) return previous;
      if (!existing) return [...previous, { id: product.id, quantity: 1 }];
      return previous.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });
  };

  /** Takes one away; the last one removes the dish from the cart. */
  const subtract = (product) =>
    setItems((previous) =>
      previous
        .map((item) =>
          item.id === product.id
            ? // If stock dropped below what's in the cart, go straight to what's left.
              {
                ...item,
                quantity: Math.min(
                  item.quantity - 1,
                  product.stock ?? Infinity,
                ),
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );

  const clear = () => setItems([]);

  /**
   * Saves the order, adds it to the customer's history and takes the dishes out
   * of stock in a single write, so either all of it happens or none of it does.
   * Throws if the order was not saved.
   *
   * database.rules.json checks every value here against the menu, so a change
   * to what is written needs a matching change there.
   */
  const placeOrder = async () => {
    if (!navigator.onLine) throw new Error("offline");

    const orderId = String(Date.now());
    const day = new Date(Number(orderId)).toISOString().split("T")[0];
    const order = { lines, count, subtotal, tax, total };

    const changes = { [`userOrders/${currentUser.uid}/${orderId}`]: day };
    let runningTotal = 0;
    const orderItems = lines.map(({ id, quantity, price }, line) => {
      // Not rounded: the rules repeat this exact sum.
      runningTotal += price * quantity;
      changes[`products/${id}/quantity`] = increment(-quantity);
      changes[`stockMoves/${id}`] = { day, order: orderId, line };
      return { line, id, quantity, price, runningTotal };
    });
    changes[`sales/${day}/${orderId}`] = {
      total,
      itemCount: orderItems.length,
      items: orderItems,
      userId: currentUser.uid,
      userEmail: currentUser.email,
      timestamp: serverTimestamp(),
    };
    await update(ref(database), changes);
    setItems([]);

    // The order is already saved, so a receipt problem must not look like a
    // failed order.
    let receiptSaved = true;
    try {
      await downloadReceipt({
        ...order,
        customer: currentUser.displayName || currentUser.email,
      });
    } catch (error) {
      console.error("Error creating receipt:", error);
      receiptSaved = false;
    }
    return { ...order, receiptSaved };
  };

  return {
    lines,
    count,
    subtotal,
    tax,
    total,
    hasStockProblem,
    quantityOf,
    add,
    subtract,
    clear,
    placeOrder,
  };
};
