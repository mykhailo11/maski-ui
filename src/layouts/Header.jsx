import Image from "../components/image/Image";
import { Link } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import LayoutContext from "./LayoutContext";
import { List } from "react-bootstrap-icons";
import Tab from "../components/buttons/Tab";
import properties from "../config/properties.json";

const Header = () => {
    const { setLayoutContext } = useContext(LayoutContext);
    const headerRef = useRef();
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(
        () => {
            const resizeObserver = new ResizeObserver(
                ([entry]) => setLayoutContext(
                    (context) => ({
                        ...context,
                        headerHeight: (entry.target.offsetHeight)
                    })
                )
            );
            resizeObserver.observe(headerRef.current);
            return () => resizeObserver.disconnect();
        },
        []
    );
    return (
        <div ref={headerRef} className="comp-header">
            <div className="util-gap-sm w-full grid-cols-5 place-items-center md:grid hidden">
                <Tab label="theater" link="/theater" />
                <Tab label="afiche" link="/poster" />
                <div>
                    <Link to="/"><Image image={`${properties.path.images}/img-logo.png`} className="w-22" /></Link>
                </div>
                <Tab label="shows" link="/shows" />
                <Tab label="reviews" link="/reviews" />
            </div>
            <div className="flex md:hidden justify-between items-center">
                <div>
                    <Link to="/"><Image image={`${properties.path.images}/img-logo.png`} className="w-22" /></Link>
                </div>
                <div className="w-fit drawer">
                    <input id="menu-drawer" type="checkbox" className="drawer-toggle" checked={menuOpen} onChange={() => setMenuOpen(!menuOpen)} />
                    <div className="drawer-content">
                        <label htmlFor="menu-drawer" className="drawer-button"><List color="black" size={28}/></label>
                    </div>
                    <div className="drawer-side">
                        <label htmlFor="menu-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                        <div className="bg-[var(--clr-yellow)] min-h-full w-80 util-spacing flex flex-col util-gap-sm" onClick={() => setMenuOpen(false)}>
                            <Tab label="theater" link="/theater" />
                            <Tab label="afiche" link="/poster" />
                            <Tab label="shows" link="/shows" />
                            <Tab label="reviews" link="/reviews" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Header;