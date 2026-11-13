import { Routes, Route } from "react-router-dom";
import Product from "./layout/Product.jsx";
import Register from "./components/Register.jsx";
import { Toaster } from "react-hot-toast";
import Login from "./components/Login.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";

function App() {
  return (
    <div className="bg-[#FAFAF7]">
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/products" element={<Product />} />
      </Routes>

      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/register" element={<Register />} />
          <Route path="/Login" element={<Login />} />
        </Route>
      </Routes>

      <Routes>
        <Route element={<ProtectedRoutes />}>
          <Route path="/cart" />
        </Route>
      </Routes>

      <Routes>
        <Route element={<ProtectedRoutes adminOnly />}>
          <Route path="/admin" />
        </Route>
      </Routes>

      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
}

export default App;
