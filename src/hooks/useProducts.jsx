import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { database } from "../firebase";

/** Live product list, cleaned up so the UI can rely on every field. */
const useProducts = () => {
  const [state, setState] = useState({
    products: [],
    loading: true,
    error: false,
  });

  useEffect(
    () =>
      onValue(
        ref(database, "products"),
        (snapshot) => {
          const products = Object.entries(snapshot.val() ?? {})
            .filter(([, product]) => product)
            .map(([key, product]) => ({
              ...product,
              // The database key is the id that every write uses.
              id: key,
              name: product.name || "Unnamed dish",
              price: Number(product.price) || 0,
              // Products added from the admin form used to be saved as "initialPrices".
              initialPrice:
                Number(product.initialPrice ?? product.initialPrices) || 0,
              quantity: Math.max(0, Number(product.quantity) || 0),
            }));
          setState({ products, loading: false, error: false });
        },
        (error) => {
          console.error("Error loading products:", error);
          setState({ products: [], loading: false, error: true });
        },
      ),
    [],
  );

  return state;
};

export default useProducts;
