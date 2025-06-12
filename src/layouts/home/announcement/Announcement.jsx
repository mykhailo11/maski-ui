import TitlePanel from "../../../components/layout/TitlePanel";
import placeholder from "../../../assets/img-placeholder.svg";
import Header, { headerType } from "../../../components/typography/Header";
import { useState } from "react";
import Button from "../../../components/buttons/Button";
import Image from "../../../components/image/Image";
import { Link } from "react-router-dom";
import ImageSlider from "../../../components/layout/ImageSlider";
import Schedule, { scheduleScale } from "../../../components/semantic/Schedule";

const Announcement = () => {
    const [announcement, setAnnouncement] = useState(
        {
            pictures: [placeholder, placeholder],
            title: "title",
            description: "description"
        }
    );
    return (
        <TitlePanel title="announcements" titleClassName="text-[var(--clr-red)]" containerClassName="comp-announcement mt-[-60px]" className="flex flex-col util-gap">
            <div className="util-switch util-gap justify-evenly items-center">
                <ImageSlider pictures={announcement.pictures} full={false} wrapperClassName="w-auto lg:w-[40vw] " />
                <Schedule date={new Date()} price="200-400 UAH" scale={scheduleScale.large}/>
            </div>
            <Link className="self-center" to="/poster"><Button label="affiche" /></Link>
        </TitlePanel>
    )
};

export default Announcement;