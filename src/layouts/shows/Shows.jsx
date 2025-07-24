import TitlePanel from "../../components/layout/TitlePanel";
import placeholder from "../../assets/img-placeholder.svg";
import Show from "./Show";
import { act, useEffect, useState } from "react";
import useDataFetch from "../../hooks/useDataFetch";
import useTranslator from "../../hooks/useTranslator";
import Loading from "../../components/semantic/Loading";

const showMapping = (data) => data.map(
    item => ({
        id: item.id,
        title: item.title,
        description: item.shortDescription,
        longDescription: item.description,
        previews: item.previews ? Object.values(item.previews).map(picture => `data:image/png;base64,${picture}`) : [placeholder],
        link: item.afiches && item.afiches.length ? item.afiches[0].checkoutLink : '',
        actors: item.actors?.map(
            actor => ({
                id: actor.id,
                fullName: actor.fullName,
                description: actor.shortDescription,
                picture: actor.previews && actor.previews.length > 0 ? `data:image/png;base64,${Object.values(actor.previews)[0]}` : placeholder
            })
        ) ?? []
    })
);

const aficheMapping = (data) => data.map(
    item => ({

    })
);

const Shows = ({ title, extended, containerClassName, titleClassName, itemClassName, itemTitleClassName, sliderClassName }) => {
    const state = useDataFetch("http://localhost:8000/api/shows");
    const [collection, setCollection] = useState(state.collection);
    const translator = useTranslator();
    useEffect(
        () => setCollection(showMapping(state.collection)),
        [state]
    );
    
    // // for testing purposes
    // const [shows, setShows] = useState(
    //     [
    //         {
    //             id: 0,
    //             title: "title",
    //             description: "description",
    //             longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
    //             previews: [placeholder],
    //             date: new Date(),
    //             price: "500 uah",
    //             actors: [
    //                 {
    //                     id: 1,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 2,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 3,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 }
    //             ]
    //         },
    //         {
    //             id: 1,
    //             title: "title",
    //             description: "description",
    //             longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
    //             previews: [placeholder],
    //             date: new Date(),
    //             price: "500 uah",
    //             actors: [
    //                 {
    //                     id: 2,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: [placeholder]
    //                 },
    //                 {
    //                     id: 3,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: [placeholder]
    //                 },
    //                 {
    //                     id: 1,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: [placeholder]
    //                 }
    //             ]
    //         },
    //         {
    //             id: 2,
    //             title: "title",
    //             description: "description",
    //             longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
    //             previews: [placeholder],
    //             date: new Date(),
    //             price: "500 uah",
    //             actors: [
    //                 {
    //                     id: 4,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 2,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 1,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 }
    //             ]
    //         },
    //         {
    //             id: 3,
    //             title: "title",
    //             description: "description",
    //             longDescription: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo dolorem possimus sunt et asperiores eligendi cupiditate architecto cumque explicabo quisquam.",
    //             previews: [placeholder],
    //             date: new Date(),
    //             price: "500 uah",
    //             actors: [
    //                 {
    //                     id: 0,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 0,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 },
    //                 {
    //                     id: 0,
    //                     fullName: "Name Name",
    //                     description: "description",
    //                     picture: placeholder
    //                 }
    //             ]
    //         }
    //     ]
    // );
    return (
        <TitlePanel titleClassName={titleClassName} title={title} className="flex flex-wrap lg:flex-col justify-center items-start lg:items-center util-gap w-full" containerClassName={`min-h-screen ${containerClassName}`}>
            <Loading className="text-white" loaded={state.loaded}>
                {
                    collection.map((item, index) => <Show sliderClassName={sliderClassName} titleClassName={itemTitleClassName} itemClassName={itemClassName} extended={extended} key={index} show={item} />)
                }
            </Loading>
        </TitlePanel>
    )
};

export default Shows;