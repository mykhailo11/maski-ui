import { useState } from "react";
import placeholder from "../../../assets/img-placeholder.svg";
import TitlePanel from "../../../components/layout/TitlePanel";
import Entry from "./Entry";

const Videography = () => {
    const [videography, setVideography] = useState(
        [
            {
                title: "title",
                picture: placeholder,
                attributes: {
                    genre: "genre",
                    director: "director"
                }
            },
            {
                title: "title",
                picture: placeholder,
                attributes: {
                    genre: "genre",
                    director: "director"
                }
            },
            {
                title: "title",
                picture: placeholder,
                attributes: {
                    genre: "genre",
                    director: "director"
                }
            },
            {
                title: "title",
                picture: placeholder,
                attributes: {
                    genre: "genre",
                    director: "director"
                }
            },
        ]
    );
    return (
        <TitlePanel title="videography" className="flex justify-center flex-wrap util-gap-sm">
            {videography.map(item => <Entry entry={item}/>)}
        </TitlePanel>
    );
};

export default Videography;