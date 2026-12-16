import {
  useContext,
  useEffect,
  useState,
  useCallback,
  createContext,
} from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext({
  cartCount: 0,
  refreshCart: async () => {},
  syncCart: () => {},
});

const countItems = (items = []) =>
  items.filter((i) => i.product).reduce((sum, i) => sum + i.quantity, 0);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartCount, setCountCart] = useState(0);

  const loggedIn = !!user;

  const syncCart = useCallback((data) => {
    setCountCart(countItems(data?.items));
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      const res = await api.get("/api/cart");
      setCountCart(countItems(res.data.items));
    } catch (error) {
      setCountCart(0);
    }
  }, []);

  useEffect(() => {
    if (user) refreshCart();
    else setCountCart(0);
  }, [loggedIn, refreshCart]);

  return (
    <CartContext.Provider value={{ cartCount, refreshCart, syncCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
