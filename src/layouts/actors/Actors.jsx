import { useState } from "react";
import Actor from "./Actor";
import placeholder from "../../assets/img-placeholder.svg";
import TitlePanel from "../../components/layout/TitlePanel";

const Actors = () => {
    // for testing purposes
    // for testing purposes
    const [actors, setActors] = useState(
        [
            {
                id: 0,
                fullName: "Name Name",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                picture: placeholder,
                shows: [
                    {
                        id: 0,
                        title: "Title Long",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title Short",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 1,
                fullName: "Name Name",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                picture: placeholder,
                shows: [
                    {
                        id: 0,
                        title: "Title Long",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title Short",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 2,
                fullName: "Name Name",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                picture: placeholder,
                shows: [
                    {
                        id: 0,
                        title: "Title Long",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title Short",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 3,
                fullName: "Name Name",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                picture: placeholder,
                shows: [
                    {
                        id: 0,
                        title: "Title Long",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title Short",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 4,
                fullName: "Name Name",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                picture: placeholder,
                shows: [
                    {
                        id: 0,
                        title: "Title Long",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        title: "Title Short",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
        ]
    );

    return (
        <TitlePanel titleClassName="text-[var(--clr-yellow)]" title="actors" className="flex flex-wrap lg:flex-col justify-center items-start lg:items-center util-gap w-full" containerClassName="min-h-screen comp-actors">
            {actors.map((item, index) => <Actor key={index} actor={item} />)}
        </TitlePanel>
    )

};

export default Actors;