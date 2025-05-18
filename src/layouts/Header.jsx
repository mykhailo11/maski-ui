import Image from "../components/image/Image";
import useTranslator from "../hooks/useTranslator";
import placeholder from "../assets/img-placeholder.svg";
import { Link } from "react-router-dom";
import { useCallback, useContext, useEffect, useRef } from "react";
import LayoutContext from "./LayoutContext";
import { List } from "react-bootstrap-icons";

const Header = () => {
    const translator = useTranslator();
    const { setLayoutContext } = useContext(LayoutContext);
    const headerRef = useRef();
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
    const drawerRef = useRef();
    const toggleDrawer = useCallback(
        () => {
            if (drawerRef.current) {
                drawerRef.current.checked = !drawerRef.current.checked
            }
        },
        []
    );
    return (
        <div ref={headerRef} className="comp-header">
            <div className="util-highlight util-gap-sm w-full grid-cols-5 place-items-center md:grid hidden util-highlight">
                <div className="uppercase text-2xl">
                    <Link to="/theater">{translator("theater")}</Link>
                </div>
                <div className="uppercase text-2xl">
                    <Link to="/poster">{translator("afiche")}</Link>
                </div>
                <div>
                    <Link to="/"><Image image={placeholder} className="w-16" /></Link>
                </div>
                <div className="uppercase text-2xl">
                    <Link to="/shows">{translator("shows")}</Link>
                </div>
                <div className="uppercase text-2xl">
                    <Link to="reviews">{translator("reviews")}</Link>
                </div>
            </div>
            <div className="flex md:hidden justify-between items-center">
                <div>
                    <Link to="/"><Image image={placeholder} className="w-16" /></Link>
                </div>
                <div className="w-fit drawer">
                    <input ref={drawerRef} id="my-drawer" type="checkbox" className="drawer-toggle" />
                    <div className="drawer-content">
                        <label htmlFor="my-drawer" className="drawer-button"><List color="black" size={28}/></label>
                    </div>
                    <div className="drawer-side">
                        <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                        <ul className="bg-white min-h-full w-80 util-spacing flex flex-col util-gap-sm util-highlight">
                            <li onClick={toggleDrawer} className="uppercase text-2xl">
                                <Link to="/theater">{translator("theater")}</Link>
                            </li>
                            <li onClick={toggleDrawer} className="uppercase text-2xl">
                                <Link to="/poster">{translator("afiche")}</Link>
                            </li>
                            <li onClick={toggleDrawer} className="uppercase text-2xl">
                                <Link to="/shows">{translator("shows")}</Link>
                            </li>
                            <li onClick={toggleDrawer} className="uppercase text-2xl">
                                <Link to="reviews">{translator("reviews")}</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Header;