import Tab from "../buttons/Tab";
import Image from "./Image";

const Profile = ({ containerClassName, pictureClassName, textClassName, picture, title, link, round = true }) => {
    return (
        <div className={`${containerClassName} flex flex-col items-center util-gap-sm`}>
            <Image image={picture} className={`${pictureClassName} object-cover aspect-square ${round ? "rounded-full" : ""}`} />
            { title &&  <div className={textClassName}><Tab label={title} link={link} /></div>}
        </div>
    );
};

export default Profile;