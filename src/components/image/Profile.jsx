import Image from "./Image";

const Profile = ({ containerClassName, pictureClassName, textClassName, picture, title }) => {
    return (
        <div className={`${containerClassName} flex flex-col items-center util-gap-sm`}>
            <Image image={picture} className={`${pictureClassName} rounded-full`} />
            <div className={textClassName}>{title}</div>
        </div>
    );
};

export default Profile;