import toast from "react-hot-toast";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";

const useAddToCart = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const { refreshCart, syncCart } = useCart();

  return async (productId, quantity = 1) => {
    if (loading) return;

    if (!user) {
      toast.error("Please login to add items in cart");
      navigate("/login");
      return;
    }

    try {
      const res = await api.post("api/cart/add-item", { productId, quantity });
      toast.success("Added to cart");
      if (res.data.items) syncCart(res.data);
      else refreshCart();
    } catch (error) {
      toast.error(err.response?.data?.message || "Could not add to cart");
    }
  };
};

export default useAddToCart;
