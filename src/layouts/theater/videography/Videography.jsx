import { useState } from "react";
import placeholder from "../../../assets/img-placeholder.svg";
import TitlePanel from "../../../components/layout/TitlePanel";
import Entry from "./Entry";

const Videography = () => {
    const [videography, setVideography] = useState(
        [
            {
                title: "title",
                picture: placeholder
            },
            {
                title: "title",
                picture: placeholder
            },
            {
                title: "title",
                picture: placeholder
            },
            {
                title: "title",
                picture: placeholder
            },
        ]
    );
    return (
        <TitlePanel title="videography" titleClassName="text-[var(--clr-red)]" className="flex justify-center flex-wrap util-gap">
            {videography.map(item => <Entry entry={item}/>)}
        </TitlePanel>
    );
};

export default Videography;