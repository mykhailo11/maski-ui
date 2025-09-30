import Show from "./Show";
import TitlePanel from "../../../components/layout/TitlePanel";
import Carousel from "../../../components/layout/Carousel";
import Button from "../../../components/buttons/Button";
import { Link } from "react-router-dom";
import Loading from "../../../components/layout/Loading";
import useDataFetch from "../../../hooks/useDataFetch";
import { api } from "../../../service/Service";

const Shows = () => {

    const data = useDataFetch(api.shows.endpoint, api.shows.mapping);
    return (
        <TitlePanel title="shows" titleClassName="text-[var(--clr-yellow)]" className="flex flex-col items-center util-gap" containerClassName="comp-shows-home">
            <Loading loaded={data.loaded}>
                <Carousel id="shows" containerClassName="w-full"
                    itemClassName="w-full max-w-[250px] lg:max-w-none lg:w-[calc(33.4%-1.5rem)]"
                    items={data.collection?.map(item => <Show show={item} key={item.id} />) ?? []} />
            </Loading>
            <Link to="/shows"><Button label="see-more" /></Link>
        </TitlePanel>
    );
};

export default Shows;