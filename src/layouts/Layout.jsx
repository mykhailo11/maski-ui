import { Outlet } from "react-router-dom";
import Header from "./Header";
import LayoutContext from "./LayoutContext";
import { useState } from "react";
import Footer from "./Footer";

const Layout = () => {
    const [layoutContext, setLayoutContext] = useState({});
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