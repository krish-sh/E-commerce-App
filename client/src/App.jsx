import { Routes, Route } from "react-router-dom";
import Product from "./layout/Product.jsx";
import Register from "./components/Register.jsx";
import { Toaster } from "react-hot-toast";
import Login from "./components/Login.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import {
  ProtectedRoutes,
  AdminProtectedRoute,
} from "./components/ProtectedRoutes.jsx";
import { PageLoadingProvider } from "./Context/PageLoadingContext.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import Cart from "./components/Cart.jsx";
import Orders from "./components/Orders.jsx";
import Admin from "./layout/Admin.jsx";
import AdminOrders from "./components/AdminOrders.jsx";

function App() {
  return (
    <PageLoadingProvider>
      <div className="bg-[#FAFAF7]">
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/products" element={<Product />} />
          <Route path="/products/:id" element={<ProductDetails />} />
        </Routes>

        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/register" element={<Register />} />
            <Route path="/Login" element={<Login />} />
          </Route>
        </Routes>

        <Routes>
          <Route element={<ProtectedRoutes />}>
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
          </Route>
        </Routes>

        <Routes>
          <Route element={<AdminProtectedRoute adminOnly />}>
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
          </Route>
        </Routes>

        <Toaster position="top-center" reverseOrder={false} />
      </div>
    </PageLoadingProvider>
  );
}

export default App;
