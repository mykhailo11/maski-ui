import TitlePanel from "../../../components/layout/TitlePanel";
import placeholder from "../../../assets/img-placeholder.svg";
import Header, { headerType } from "../../../components/typography/Header";
import { useState } from "react";
import Button from "../../../components/buttons/Button";
import Image from "../../../components/image/Image";
import { Link } from "react-router-dom";

const Announcement = () => {
    const [announcement, setAnnouncement] = useState(
        {
            title: "title",
            description: "description"
        }
    );
    return (
        <TitlePanel title="announcements" className="util-switch util-gap justify-evenly items-center">
            <Image image={placeholder} className="lg:h-[calc(50vw-2*var(--util-spacing))] w-[calc(100vh-2*var(--util-spacing)-var(--util-title-size))]"/>
            <div className="flex flex-col util-gap-sm items-center">
                <Header type={headerType.header} label={announcement.title} />
                <p>{announcement.description}</p>
                <Link to="/poster"><Button label="affiche" /></Link>
            </div>
        </TitlePanel>
    )
};

export default Announcement;