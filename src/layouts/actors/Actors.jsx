import Actor from "./Actor";
import TitlePanel from "../../components/layout/TitlePanel";
import useDataFetch from "../../hooks/useDataFetch";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import Loading from "../../components/layout/Loading";
import { api } from "../../service/Service";

const Actors = () => {
    const data = useDataFetch(api.actors.endpoint, api.actors.mapping);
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