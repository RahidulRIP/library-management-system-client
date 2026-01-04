import { Outlet } from "react-router-dom";
import Navbar from "../Pages/shared/Navbar";
import Footer from "../Pages/shared/Footer";
import ScrollToTop from "../components/ScrollToTop";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <Navbar></Navbar>
            <main className="min-h-[calc(100vh-412px)]">
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;