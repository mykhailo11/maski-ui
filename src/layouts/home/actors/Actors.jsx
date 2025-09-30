import TitlePanel from "../../../components/layout/TitlePanel";
import Button, { buttonType } from "../../../components/buttons/Button";
import Profile from "../../../components/image/Profile";
import { Link } from "react-router-dom";
import Loading from "../../../components/layout/Loading";
import useDataFetch from "../../../hooks/useDataFetch";
import { api } from "../../../service/Service";
import Carousel from "../../../components/layout/Carousel";

const Actors = () => {
    const data = useDataFetch(api.actors.endpoint, api.actors.mapping);

    return (
        <TitlePanel title="actors" titleClassName="text-white" containerClassName="comp-actors-home" className="flex flex-col items-center util-gap">
            <Loading loaded={data.loaded}>
                <Carousel id="shows" containerClassName="w-full" iconClassName="bg-[var(--clr-red-200)]"
                    itemClassName="lg:w-[calc(25%-1.5rem)]"
                    items={data.collection?.map(
                        (item, index) => <Profile key={index}
                            containerClassName="basis-auto w-full"
                            pictureClassName="w-28 lg:w-40 aspect-square comp-yellow-brd shadow-[0_15px_15px_rgba(0,0,0,0.25)]"
                            textClassName="text-white text-sm text-center"
                            link={`/actors#actor${item.id}`}
                            picture={item.previews[0]}
                            title={item.fullName} />
                    ) ?? []} />
            </Loading>
            <Link to="/actors"><Button type={buttonType.yellow} label="see-more" /></Link>
        </TitlePanel>
    );
};

export default Actors;