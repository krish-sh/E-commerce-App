import { Routes, Route } from "react-router-dom";
import Product from "./layout/Product.jsx";
import Register from "./components/Register.jsx";
import { Toaster } from "react-hot-toast";
import Login from "./components/Login.jsx";

function App() {
  return (
    <div className="bg-[#FAFAF7]">
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/products" element={<Product />} />
      </Routes>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
      </Routes>

      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
}

export default App;
