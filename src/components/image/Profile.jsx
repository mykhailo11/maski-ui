import { Link } from "react-router-dom";
import Tab from "../buttons/Tab";
import Image from "./Image";

const Profile = ({ containerClassName, pictureClassName, textClassName, picture, title, link, round = true }) => {
    return (
        <Link to={link} className={`${containerClassName} flex flex-col items-center util-gap-sm`}>
            <Image image={picture} className={`${pictureClassName} object-cover object-center ${round ? "rounded-full" : ""}`} />
            { title &&  <div className={textClassName}><Tab label={title} link={link} /></div>}
        </Link>
    );
};

export default Profile;