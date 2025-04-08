import Image from "./Image";

const Profile = ({ containerClassName, pictureClassName, textClassName, picture, title, round = true }) => {
    return (
        <div className={`${containerClassName} flex flex-col items-center util-gap-sm`}>
            <Image image={picture} className={`${pictureClassName} ${round ? "rounded-full" : ""}`} />
            <div className={textClassName}>{title}</div>
        </div>
    );
};

export default Profile;