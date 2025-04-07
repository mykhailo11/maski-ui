import { useState } from "react";
import TitlePanel from "../../../components/layout/TitlePanel";
import placeholder from "../../../assets/img-placeholder.svg";
import Button from "../../../components/buttons/Button";
import Profile from "../../../components/image/Profile";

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
        <TitlePanel title="actors" className="flex flex-col items-center util-gap">
            <div className="w-full justify-center flex flex-wrap util-gap-md">
                {
                    actors.map(
                        (item, index) => <Profile key={index}
                            containerClassName="basis-auto"
                            pictureClassName="w-40"
                            picture={item.picture}
                            title={item.fullName} />
                    )
                }
            </div>
            <Button label="see-more" />
        </TitlePanel>
    );
};

export default Actors;