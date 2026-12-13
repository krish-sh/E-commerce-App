import toast from "react-hot-toast";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const useAddToCart = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  return async (productId, quantity = 1) => {
    if (loading) return;

    if (!user) {
      toast.error("Please login to add items in cart");
      navigate("/login");
      return;
    }

    try {
      await api.post("api/cart/add-item", { productId, quantity });
      toast.success("Added to cart");
    } catch (error) {
      toast.error(err.response?.data?.message || "Could not add to cart");
    }
  };
};

export default useAddToCart;
