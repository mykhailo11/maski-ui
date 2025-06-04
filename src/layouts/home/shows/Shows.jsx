import { useState } from "react";
import Show from "./Show";
import placeholder from "../../../assets/img-placeholder.svg";
import TitlePanel from "../../../components/layout/TitlePanel";
import Carousel from "../../../components/layout/Carousel";
import Button from "../../../components/buttons/Button";
import { Link } from "react-router-dom";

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
        <TitlePanel title="shows" titleClassName="text-[var(--clr-yellow)]" className="flex flex-col items-center util-gap" containerClassName="comp-shows-home">
            <Carousel id="shows" containerClassName="w-full" itemClassName="w-full max-w-[300px]" items={shows.map(item => <Show show={item} key={item.id} />)} />
            <Link to="/shows"><Button label="see-more" /></Link>
        </TitlePanel>
    );
};

export default Shows;