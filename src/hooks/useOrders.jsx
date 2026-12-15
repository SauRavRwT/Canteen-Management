import { useEffect, useMemo, useState } from "react";
import { get, onValue, ref, update } from "firebase/database";
import { database } from "../firebase";

/** Everyone's sales, live: { [day]: { [orderId]: sale } }. Admins only. */
export const useSales = () => {
  const [state, setState] = useState({
    sales: null,
    loading: true,
    error: false,
  });

  useEffect(
    () =>
      onValue(
        ref(database, "sales"),
        (snapshot) =>
          setState({ sales: snapshot.val(), loading: false, error: false }),
        (error) => {
          console.error("Error loading orders:", error);
          setState({ sales: null, loading: false, error: true });
        },
      ),
    [],
  );

  return state;
};

/** One customer's sales, in the same shape. Looks up only their own orders. */
export const useMySales = (uid) => {
  const [state, setState] = useState({
    sales: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    // Counts up on every change, so a slow answer can't replace a newer one.
    let latest = 0;

    const fail = (error) => {
      console.error("Error loading orders:", error);
      setState({ sales: null, loading: false, error: true });
    };

    const unsubscribe = onValue(
      ref(database, `userOrders/${uid}`),
      async (snapshot) => {
        const request = ++latest;
        try {
          const found = await Promise.all(
            Object.entries(snapshot.val() ?? {}).map(async ([id, day]) => {
              const sale = await get(ref(database, `sales/${day}/${id}`));
              return [day, id, sale.val()];
            }),
          );
          if (request !== latest) return;

          const sales = {};
          found.forEach(([day, id, sale]) => {
            if (sale) (sales[day] ??= {})[id] = sale;
          });
          setState({ sales, loading: false, error: false });
        } catch (error) {
          if (request === latest) fail(error);
        }
      },
      fail,
    );

    return () => {
      latest = -1;
      unsubscribe();
    };
  }, [uid]);

  return state;
};

/**
 * Orders placed before customers had their own order list are missing from it.
 * Returns the database changes that add them: { "userOrders/uid/orderId": day }.
 */
export const findUnlinkedOrders = async (sales) => {
  const linked = (await get(ref(database, "userOrders"))).val() ?? {};
  const changes = {};
  Object.entries(sales ?? {}).forEach(([day, daySales]) =>
    Object.entries(daySales ?? {}).forEach(([id, sale]) => {
      if (sale?.userId && !linked[sale.userId]?.[id]) {
        changes[`userOrders/${sale.userId}/${id}`] = day;
      }
    }),
  );
  return changes;
};

export const linkOrders = (changes) => update(ref(database), changes);

/** Sales as a flat list of orders with dish names. */
export const useOrders = (products, sales) =>
  useMemo(() => {
    const menu = new Map(products.map((product) => [product.id, product]));

    return Object.entries(sales ?? {}).flatMap(([day, daySales]) =>
      Object.entries(daySales ?? {})
        .filter(([, sale]) => sale)
        .map(([id, sale]) => {
          const items = (sale.items ?? []).filter(Boolean).map((item) => {
            const product = menu.get(String(item.id));
            return {
              ...item,
              id: String(item.id),
              name: product?.name || `Dish ${item.id}`,
              price: Number(item.price ?? product?.price) || 0,
              quantity: Number(item.quantity) || 0,
            };
          });
          return {
            id,
            // `day` alone has no time of day, so prefer the real timestamp.
            date: new Date(sale.timestamp ?? day),
            userEmail: sale.userEmail || "N/A",
            items,
            total:
              Number(sale.total) ||
              items.reduce((sum, item) => sum + item.price * item.quantity, 0),
            status: sale.status || "Completed",
          };
        }),
    );
  }, [products, sales]);

export const sortOrders = (orders, key, direction) => {
  const sign = direction === "asc" ? 1 : -1;
  return [...orders].sort((a, b) => sign * (a[key] - b[key]));
};
