import TitlePanel from "../../components/layout/TitlePanel";
import placeholder from "../../assets/img-placeholder.svg";
import Show from "./Show";
import useDataFetch from "../../hooks/useDataFetch";
import Loading from "../../components/layout/Loading";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import { filesMapping } from "../../util/Mappings";

const showMapping = (data) => data.map(
    item => ({
        id: item.id,
        title: item.title,
        description: item.shortDescription,
        longDescription: item.description,
        previews: filesMapping(item.previews, placeholder),
        link: item.afiches ? item.afiches[0]?.checkoutLink ?? '' : '',
        actors: item.actors?.map(
            actor => ({
                id: actor.id,
                fullName: actor.fullName,
                description: actor.shortDescription,
                picture: filesMapping(actor.previews, placeholder)[0]
            })
        ) ?? []
    })
);

const aficheMapping = (data) => data.map(
    item => ({
        id: item.id,
        title: item.show.title,
        description: item.show.shortDescription,
        longDescription: item.show.description,
        previews: filesMapping(item.show.previews, placeholder),
        date: new Date(item.schedule),
        time: item.time,
        price: item.price,
        actors: item.show.actor?.map(
            actor => ({
                id: actor.id,
                fullName: actor.fullName,
                description: actor.shortDescription,
                picture: filesMapping(actor.previews, placeholder)[0]
            })
        ) ?? []
    })
);

const Shows = ({ title, extended, containerClassName, titleClassName, itemClassName, itemTitleClassName, sliderClassName }) => {
    // change to relative link
    const data = useDataFetch(extended ? "http://localhost:8000/api/afiches" : "/api/shows", extended ? aficheMapping : showMapping);
    useScrollDeferred(data.loaded, [data.collection]);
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
            <Loading className="text-white" loaded={data.loaded}>
                {
                    data.collection.map(
                        (item) => <Show
                            sliderClassName={sliderClassName}
                            titleClassName={itemTitleClassName}
                            itemClassName={itemClassName}
                            extended={extended}
                            key={item.id}
                            show={item} />
                    )
                }
            </Loading>
        </TitlePanel>
    )
};

export default Shows;