import { useState } from "react";
import Show from "./Show";
import placeholder from "../../../assets/img-placeholder.svg";
import TitlePanel from "../../../components/layout/TitlePanel";
import Carousel from "../../../components/layout/Carousel";
import Button from "../../../components/buttons/Button";

const Shows = () => {

    // for testing purposes
    const [shows, setShows] = useState(
        [
            {
                id: 0,
                title: "title",
                description: "description",
                logo: placeholder
            },
            {
                id: 1,
                title: "title",
                description: "description",
                logo: placeholder
            },
            {
                id: 2,
                title: "title",
                description: "description",
                logo: placeholder
            },
            {
                id:3,
                title: "title",
                description: "description",
                logo: placeholder
            }
        ]
    );
    return (
        <TitlePanel title="shows" className="flex flex-col items-center util-gap">
            <Carousel id="shows" containerClassName="w-full" itemClassName="w-full lg:max-w-[600px]" items={shows.map(item => <Show show={item} key={item.id} />)} />
            <Button label="see-more" />
        </TitlePanel>
    );
};

export default Shows;