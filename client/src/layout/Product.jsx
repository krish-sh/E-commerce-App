import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import { usePageLoading } from "../Context/PageLoadingContext.jsx";
import NavBarSkeleton from "../components/NavbarSkeleton.jsx";
import FooterSkeleton from "../components/FotterSkeleton.jsx";

const Product = () => {
  const { pageLoading } = usePageLoading();

  return (
    <div className="flex min-h-screen flex-col">
      {pageLoading ? <NavBarSkeleton /> : <NavBar />}
      <main className="flex-1">
        <Outlet />
      </main>
      {pageLoading ? <FooterSkeleton /> : <Footer />}
    </div>
  );
};

export default Product;
