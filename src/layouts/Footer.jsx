import { Envelope, Facebook, Instagram, Tiktok } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import useTranslator from "../hooks/useTranslator";
import properties from "../config/properties.json";

const Footer = () => {
    const translator = useTranslator();
    return (
        <div className="comp-footer">
            <div className="flex flex-row util-gap-sm">
                <a href={properties.social.tiktok} target="_blank"><Tiktok color="black" size={28} /></a>
                <a href={properties.social.instagram} target="_blank"><Instagram color="black" size={28} /></a>
                <a href={properties.social.facebook} target="_blank"><Facebook color="black" size={28} /></a>
                <a href={properties.social.email} target="_blank"><Envelope color="black" size={28} /></a>
            </div>
            <div className="grid grid-cols-5 place-items-center util-gap-sm">
                <Link to="/"><div>{translator("home")}</div></Link>
                <Link to="/theater"><div>{translator("theater")}</div></Link>
                <Link to="/poster"><div>{translator("afiche")}</div></Link>
                <Link to="/shows"><div>{translator("shows")}</div></Link>
                <Link to="/reviews"><div>{translator("reviews")}</div></Link>
            </div>
        </div>
    )
};

export default Footer;