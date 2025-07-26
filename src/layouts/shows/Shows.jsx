import TitlePanel from "../../components/layout/TitlePanel";
import placeholder from "../../assets/img-placeholder.svg";
import Show from "./Show";
import useDataFetch from "../../hooks/useDataFetch";
import Loading from "../../components/layout/Loading";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import { filesMapping } from "../../util/Mappings";
import { useEffect, useState } from "react";

const context = {
    show: {
        mapping: (data) => data.map(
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
        ),
        link: "/api/shows"
    },
    afiche: {
        mapping: (data) => data.map(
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
        ),
        link: "/api/afiches"
    }
}

const Shows = ({ title, extended, containerClassName, titleClassName, itemClassName, itemTitleClassName, sliderClassName }) => {
    const [state, setState] = useState(extended ? context.afiche : context.show);
    useEffect(
        () => setState(extended ? context.afiche : context.show),
        [extended]
    );
    const data = useDataFetch(state.link, state.mapping);
    useScrollDeferred(data.loaded, [data.collection, extended, state]);
    return (
        <TitlePanel titleClassName={titleClassName} title={title} className="flex flex-wrap lg:flex-col justify-center items-start lg:items-center util-gap w-full" containerClassName={`min-h-screen ${containerClassName}`}>
            <Loading className={extended ? "text-black" : "text-white"} loaded={data.loaded}>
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