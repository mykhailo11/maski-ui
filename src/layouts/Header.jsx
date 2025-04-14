import Image from "../components/image/Image";
import useTranslator from "../hooks/useTranslator";
import placeholder from "../assets/img-placeholder.svg";
import { Link } from "react-router-dom";
import { useContext, useEffect, useRef } from "react";
import LayoutContext from "./LayoutContext";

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
    return (
        <div ref={headerRef} className="comp-header">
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
    )
};

export default Header;