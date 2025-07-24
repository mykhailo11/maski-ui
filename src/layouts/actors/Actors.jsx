import Actor from "./Actor";
import placeholder from "../../assets/img-placeholder.svg";
import TitlePanel from "../../components/layout/TitlePanel";
import useDataFetch from "../../hooks/useDataFetch";
import { filesMapping } from "../../util/Mappings";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import Loading from "../../components/layout/Loading";

const actorMapping = (actors) => actors.map(
    item => ({
        id: item.id,
        fullName: item.fullName,
        description: item.shortDescription,
        longDescription: item.description,
        previews: filesMapping(item.previews, placeholder),
        shows: item.shows?.map(
            show => ({
                id: show.id,
                title: show.title,
                picture: filesMapping(show.previews, placeholder)[0]
            })
        ) ?? []
    })
);

const Actors = () => {
    const data = useDataFetch("http://localhost:8000/api/actors", actorMapping);
    useScrollDeferred(data.loaded, [data.collection]);

    return (
        <TitlePanel titleClassName="text-[var(--clr-yellow)]" title="actors" className="flex flex-wrap lg:flex-col justify-center items-start lg:items-center util-gap w-full" containerClassName="min-h-screen comp-actors">
            <Loading className="text-white" loaded={data.loaded}>
                {
                    data.collection.map((item) => <Actor key={item.id} actor={item} />)
                }
            </Loading>
        </TitlePanel>
    )

};

export default Actors;