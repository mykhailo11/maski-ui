import { Envelope, Facebook, Instagram, Tiktok } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import useTranslator from "../hooks/useTranslator";
import properties from "../config/properties.json";
import Tab from "../components/buttons/Tab";
import Image from "../components/image/Image";

const Footer = () => {
    const translator = useTranslator();
    return (
        <div className="comp-footer">
            <Image image={`${properties.path.images}/img-footer-logo.png`} className="aspect-square self-center h-[12rem]" />
            <div className="flex flex-col util-gap-sm items-center">
                <Tab label="sectors" className="text-center text-[var(--clr-yellow)]" />
                <div className="util-highlight flex flex-col text-white util-gap-tiny items-center comp-text-block">
                    <div><Link to="/">{translator("home")}</Link></div>
                    <div><Link to="/theater">{translator("theater")}</Link></div>
                    <div><Link to="/poster">{translator("afiche")}</Link></div>
                    <div><Link to="/shows">{translator("shows")}</Link></div>
                    <div><Link to="/actors">{translator("actors")}</Link></div>
                    <div><Link to="/partners">{translator("partners")}</Link></div>
                    <div><Link to="/reviews">{translator("reviews")}</Link></div>
                </div>
            </div>
            <div className="flex flex-col util-gap-sm util-gap-sm items-center">
                <Tab label="contacts" className="text-center text-[var(--clr-yellow)]" />
                <div className="util-highlight flex flex-col text-white util-gap-tiny items-center text-center comp-text-block">
                    <div><a href={properties.contacts.address.link} className="text-wrap" target="_blank">{properties.contacts.address.title}</a></div>
                    <div><a href={`tel:${properties.contacts.phone}`} target="_blank">{properties.contacts.phone}</a></div>
                </div>
            </div>
            <div className="flex flex-col util-gap-sm items-center">
                <Tab label="social-media" className="text-center text-[var(--clr-yellow)]" />
                <div className="icons grid grid-cols-2 util-gap-sm">
                    <a href={properties.social.tiktok} target="_blank"><Tiktok color="white" size={28} /></a>
                    <a href={properties.social.instagram} target="_blank"><Instagram color="white" size={28} /></a>
                    <a href={properties.social.facebook} target="_blank"><Facebook color="white" size={28} /></a>
                    <a href={properties.social.email} target="_blank"><Envelope color="white" size={28} /></a>
                </div>
            </div>
        </div>
    )
};

export default Footer;