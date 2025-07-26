import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import LayoutContext from "./LayoutContext";
import { useEffect, useState } from "react";
import Footer from "./Footer";

const Layout = () => {
    const [layoutContext, setLayoutContext] = useState({});
    const path = useLocation();
    useEffect(
        () => {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth",
            });
        },
        [path]
    )
    return (
        <LayoutContext value={{ layoutContext, setLayoutContext }}>
            <Header />
            <div className="mt-[-0.5rem]">
                <Outlet />
            </div>
            <Footer />
        </LayoutContext>
    );
};

export default Layout;