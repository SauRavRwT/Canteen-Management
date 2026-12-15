import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";
import { useCart } from "./hooks/useCart";
import useProducts from "./hooks/useProducts";

const StoreContext = createContext();

/** Live menu and cart, shared by every signed-in page. */
// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  return useContext(StoreContext);
}

export function StoreProvider({ children }) {
  const { currentUser } = useAuth();
  const menu = useProducts();
  const cart = useCart(menu.products, currentUser);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <StoreContext.Provider value={{ menu, cart, cartOpen, setCartOpen }}>
      {children}
    </StoreContext.Provider>
  );
}
