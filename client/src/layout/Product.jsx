  import NavBar from "../components/NavBar.jsx";
  import Footer from "../components/Footer.jsx";
  import { usePageLoading } from "../Context/PageLoadingContext.jsx";
  import FotterSkeleton from "../components/FotterSkeleton.jsx";
  import NavbarSkeleton from "../components/NavbarSkeleton.jsx";
  import Products from "../components/Products.jsx";
  import { useAuth } from "../Context/AuthContext.jsx";
  import { Navigate } from "react-router-dom";

  const Product = () => {
    const { user, loading } = useAuth();
    const { pageLoading } = usePageLoading();

    if (loading) return null;

    if (user.role === "admin") {
      return <Navigate to={"/admin"} replace />;
    }

    return (
      <div className="flex min-h-screen flex-col">
        {pageLoading ? <NavbarSkeleton /> : <NavBar />}
        <main className="flex-1">
          <Products />
        </main>
        {pageLoading ? <FotterSkeleton /> : <Footer />}
      </div>
    );
  };

  export default Product;
