import AdminNavbar from "../components/AdminNavbar.jsx";
import AdminNavbarSke from "../components/AdminNavbarSkel.jsx";
import AdminProducts from "../components/AdminProduct.jsx";
import { usePageLoading } from "../Context/PageLoadingContext.jsx";

const Admin = () => {
  const { pageLoading } = usePageLoading();

  return (
    <div className="flex min-h-screen flex-col">
      {pageLoading ? <AdminNavbarSke /> : <AdminNavbar />}
      <main className="flex-1">
        <AdminProducts />
      </main>
    </div>
  );
};

export default Admin
