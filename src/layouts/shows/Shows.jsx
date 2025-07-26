import TitlePanel from "../../components/layout/TitlePanel";
import Show from "./Show";
import useDataFetch from "../../hooks/useDataFetch";
import Loading from "../../components/layout/Loading";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import { useEffect, useState } from "react";
import { api } from "../../service/Service";

const Shows = ({ title, extended, containerClassName, titleClassName, itemClassName, itemTitleClassName, sliderClassName }) => {
    const [state, setState] = useState(extended ? api.afiches : api.shows);
    useEffect(
        () => setState(extended ? api.afiches : api.shows),
        [extended]
    );
    const data = useDataFetch(state.endpoint, state.mapping);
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