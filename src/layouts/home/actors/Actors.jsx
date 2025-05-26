import { useState } from "react";
import TitlePanel from "../../../components/layout/TitlePanel";
import placeholder from "../../../assets/img-placeholder.svg";
import Button, { buttonType } from "../../../components/buttons/Button";
import Profile from "../../../components/image/Profile";
import { Link } from "react-router-dom";

const Actors = () => {
    // for testing purposes
    const [actors, setActors] = useState(
        [
            {
                id: 0,
                fullName: "Name Name",
                description: "description",
                picture: placeholder
            },
            {
                id: 1,
                fullName: "Name Name",
                description: "description",
                picture: placeholder
            },
            {
                id: 2,
                fullName: "Name Name",
                description: "description",
                picture: placeholder
            },
            {
                id: 3,
                fullName: "Name Name",
                description: "description",
                picture: placeholder
            },
            {
                id: 4,
                fullName: "Name Name",
                description: "description",
                picture: placeholder
            },
        ]
    );

    return (
        <TitlePanel title="actors" titleClassName="text-white" containerClassName="comp-actors-home" className="flex flex-col items-center util-gap">
            <div className="w-full justify-center flex flex-wrap util-gap-md">
                {
                    actors.map(
                        (item, index) => <Profile key={index}
                            containerClassName="basis-auto"
                            pictureClassName="w-40 border-2 border-[var(--clr-yellow)] shadow-[0_15px_15px_rgba(0,0,0,0.25)]"
                            textClassName="text-white"
                            picture={item.picture}
                            title={item.fullName} />
                    )
                }
            </div>
            <Link to="/actors"><Button type={buttonType.yellow} label="see-more" /></Link>
        </TitlePanel>
    );
};

export default Actors;