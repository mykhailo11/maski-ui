import TitlePanel from "../../components/layout/TitlePanel";
import placeholder from "../../assets/img-placeholder.svg";
import Show from "./Show";
import { useState } from "react";

const Shows = ({ title, extended, containerClassName, titleClassName, itemClassName, itemTitleClassName, sliderClassName }) => {
    // for testing purposes
    const [shows, setShows] = useState(
        [
            {
                id: 0,
                title: "title",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                logo: placeholder,
                date: new Date(),
                price: "500 uah",
                actors: [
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
                    }
                ]
            },
            {
                id: 1,
                title: "title",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                logo: placeholder,
                date: new Date(),
                price: "500 uah",
                actors: [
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
                        id: 1,
                        fullName: "Name Name",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 2,
                title: "title",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                logo: placeholder,
                date: new Date(),
                price: "500 uah",
                actors: [
                    {
                        id: 4,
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
                        id: 1,
                        fullName: "Name Name",
                        description: "description",
                        picture: placeholder
                    }
                ]
            },
            {
                id: 3,
                title: "title",
                description: "description",
                longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
                logo: placeholder,
                date: new Date(),
                price: "500 uah",
                actors: [
                    {
                        id: 0,
                        fullName: "Name Name",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        fullName: "Name Name",
                        description: "description",
                        picture: placeholder
                    },
                    {
                        id: 0,
                        fullName: "Name Name",
                        description: "description",
                        picture: placeholder
                    }
                ]
            }
        ]
    );
    return (
        <TitlePanel titleClassName={titleClassName} title={title} className="flex flex-wrap lg:flex-col justify-center items-start lg:items-center util-gap w-full" containerClassName={`min-h-screen ${containerClassName}`}>
            {shows.map((item, index) => <Show sliderClassName={sliderClassName} titleClassName={itemTitleClassName} itemClassName={itemClassName} extended={extended} key={index} show={item} />)}
        </TitlePanel>
    )
};

export default Shows;